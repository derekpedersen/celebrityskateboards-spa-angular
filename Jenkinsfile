def runWithPinnedNode(String command) {
    sh """#!/usr/bin/env bash
set -euo pipefail
export NVM_DIR="\$HOME/.nvm"
if [[ ! -s "\$NVM_DIR/nvm.sh" ]]; then
    printf 'Install nvm on the Jenkins agent before running this pipeline.\\n' >&2
    exit 1
fi
source "\$NVM_DIR/nvm.sh" --no-use
nvm install
nvm use
node -e "const assert = require('assert'); const engines = require('./package.json').engines; assert.strictEqual(process.versions.node, engines.node);"
[[ "\$(npm --version)" == "\$(node -p \"require('./package.json').engines.npm\")" ]]
${command}
"""
}

pipeline {
    agent {
        label 'build-node-stable'
    }
    options {
        skipDefaultCheckout true
    }
    stages {
        stage('Checkout') {
            steps{
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    checkout scm
                }
            }
        }
        stage('Dependencies') {
            steps{
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm ci')
                }
            }
        }
        stage('Build') {
            steps{
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm run build')
                }
            }
        }
        stage('Lint') {
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm run lint')
                }
            }
        }
        stage('Test') {
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm test')
                }
            }
        }
        stage('Browser Smoke') {
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('CI=true npm run smoke')
                }
            }
        }
        stage('Docker') {
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm run docker:build')
                }
            }
        }
        stage('Publish') {
            when {
                expression { env.BRANCH_NAME == 'main' }
            }
            steps {
                withCredentials([[$class: 'StringBinding', credentialsId: 'GCLOUD_PROJECT_ID', variable: 'GCLOUD_PROJECT_ID']]) {
                    dir('/root/workspace/celebrityskateboards-spa-angular') {
                        sh 'npm run docker:tag'
                        sh 'npm run docker:publish'
                    }
                }
            }
        }
        stage('Deploy') {
            when {
                expression { env.BRANCH_NAME == 'main' }
            }
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    sh 'npm run set-version'
                    sh 'npm run deploy'
                }
            }
        }
    }
}