def runWithPinnedNode(String command, boolean needsBrowser = false) {
    def browserSetup = needsBrowser ? 'source .ci/ci-chrome.sh' : ''
    sh """#!/usr/bin/env bash
set -euo pipefail
source .ci/ci-node.sh
${browserSetup}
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
    environment {
        NG_BUILD_MAX_WORKERS = '1'
        GOMAXPROCS = '1'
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
                    runWithPinnedNode('node --test .test/ci-node.test.js && npm ci')
                }
            }
        }
        stage('Build') {
            environment {
                NG_BUILD_PARALLEL_TS = '0'
                NODE_OPTIONS = '--max-old-space-size=224 --max-semi-space-size=2'
            }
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
            environment {
                NG_BUILD_PARALLEL_TS = '0'
                NODE_OPTIONS = '--max-old-space-size=288 --max-semi-space-size=1'
            }
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('npm test -- --builder-mode=application --source-map=false', true)
                }
            }
        }
        stage('Browser Smoke') {
            steps {
                dir('/root/workspace/celebrityskateboards-spa-angular') {
                    runWithPinnedNode('CI=true npm run e2e', true)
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