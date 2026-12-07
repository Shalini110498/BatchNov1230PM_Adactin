pipeline {
    agent any 
    stages{
        stage('Checkout'){
            steps{
                echo 'Checking out source code from Github'
                checkout scm
            }
        }
        stage('Install Dependencies'){
            steps{
                echo 'Installing npm dependencies'
                bat 'npm ci'
            }
        }
        stage('Clean Previous Results'){
            steps{
                echo 'Cleaning Previous Allure Results'
                bat 'npm run allure-clean'
            }
        }
        stage('Execute Automation Tests'){
            steps{
                echo 'Executing Playwright Scripts'
                bat 'npm run test'
            }
        }
    }
    post{
        always {
            echo 'Generating Allure Results'

            script{
                if(fileExists('allure-results')){
                    bat * * *
                    if exist "allure-results\\*"(
                        npm run allure-generate
                    ) else (
                        echo No Allure results found
                    ) * * *
                }
            }
        }
        success{
            echo 'Automation execution completed successfully'
        }
        failure {
            echo 'Automation execution failed'
        }
    }
}