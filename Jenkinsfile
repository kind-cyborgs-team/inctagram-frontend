def app

pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    environment {
        ENV_TYPE = "production"
        PORT = "3000"
        NAMESPACE = "realtproperties-uk"
        REGISTRY_HOSTNAME = "kindcyborgs"
        REGISTRY = "registry.hub.docker.com"
        PROJECT = "inctagram-frontend"
        DEPLOYMENT_NAME = "inctagram-frontend-deployment"
    }

    stages {
        stage('Clone repository') {
            steps {
                script {
                    def scmVars = checkout scm

                    if (!scmVars.GIT_COMMIT || !(scmVars.GIT_COMMIT ==~ /[0-9a-fA-F]{40}/)) {
                        error 'Invalid Git commit SHA'
                    }

                    env.IMAGE_NAME = "${env.BUILD_ID}_${env.ENV_TYPE}_${scmVars.GIT_COMMIT}"
                    env.DOCKER_BUILD_NAME = "${env.REGISTRY_HOSTNAME}/${env.PROJECT}:${env.IMAGE_NAME}"
                }
            }
        }

        stage('Build docker image') {
            steps {
                script {
                    app = docker.build(env.DOCKER_BUILD_NAME)
                }
            }
        }

        stage('Push docker image') {
            steps {
                script {
                    docker.withRegistry("https://${env.REGISTRY}", 'realtproperties-uk') {
                        app.push(env.IMAGE_NAME)
                    }
                }
            }
        }

        stage('Delete image local') {
            steps {
                sh 'docker rmi -f "$DOCKER_BUILD_NAME"'
            }
        }

        stage('Preparing deployment') {
            steps {
                sh 'git restore --source=HEAD -- deployment.yaml'

                sh 'bash preparingDeploy.sh "$REGISTRY_HOSTNAME" "$PROJECT" "$IMAGE_NAME" "$DEPLOYMENT_NAME" "$PORT" "$NAMESPACE"'

                sh 'cat deployment.yaml'
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withKubeConfig([credentialsId: 'prod-kubernetes']) {
                    sh 'kubectl apply -f deployment.yaml'
                    sh 'kubectl rollout status deployment/"$DEPLOYMENT_NAME" --namespace="$NAMESPACE"'
                    sh 'kubectl get services -o wide --namespace="$NAMESPACE"'
                }
            }
        }
    }
}
