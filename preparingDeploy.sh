#!/bin/bash
set -euo pipefail

fail() {
  echo "Error: $*" >&2
  exit 1
}

if (( $# != 6 )); then
  echo "Usage: $0 REGISTRY_HOSTNAME PROJECT TAG_VERSION DEPLOYMENT_NAME PORT_CONTAINER NAMESPACE" >&2
  exit 2
fi

registry=$1
project=$2
tag=$3
deployment=$4
port=$5
namespace=$6

for value in "$@"; do
  [[ -n $value ]] || fail "Arguments must not be empty"
done

[[ -f deployment.yaml && -r deployment.yaml ]] ||
  fail "deployment.yaml is missing or unreadable"

name_re='^[a-z0-9][a-z0-9._:/-]*$'

for value in "$registry" "$project" "$deployment" "$namespace"; do
  [[ $value =~ $name_re ]] ||
    fail "Unsupported characters in name: $value"
done

tag_re='^[A-Za-z0-9_][A-Za-z0-9_.-]{0,127}$'
[[ $tag =~ $tag_re ]] ||
  fail "Invalid Docker image tag"

port_re='^[1-9][0-9]{0,4}$'
[[ $port =~ $port_re ]] && (( port <= 65535 )) ||
  fail "Port must be an integer from 1 to 65535"

tokens=(
  REGISTRY_HOSTNAME
  PROJECT
  TAG_VERSION
  DEPLOYMENT_NAME
  PORT_CONTAINER
  NAMESPACE
)

for token in "${tokens[@]}"; do
  for value in "$@"; do
    [[ $value != *"$token"* ]] ||
      fail "Argument contains reserved placeholder: $token"
  done

  grep -Fq "$token" deployment.yaml ||
    fail "Missing placeholder: $token"
done

tmp=$(mktemp ./deployment.yaml.XXXXXX) ||
  fail "Cannot create temporary file"

trap 'rm -f -- "$tmp"' EXIT

cp -p -- deployment.yaml "$tmp"

sed -i \
  -e "s|REGISTRY_HOSTNAME|$registry|g" \
  -e "s|PROJECT|$project|g" \
  -e "s|TAG_VERSION|$tag|g" \
  -e "s|DEPLOYMENT_NAME|$deployment|g" \
  -e "s|PORT_CONTAINER|$port|g" \
  -e "s|NAMESPACE|$namespace|g" \
  "$tmp"

for token in "${tokens[@]}"; do
  if grep -Fq "$token" "$tmp"; then
    fail "Unresolved placeholder: $token"
  else
    status=$?
    [[ $status -eq 1 ]] ||
      fail "Cannot verify placeholder: $token"
  fi
done

mv -f -- "$tmp" deployment.yaml

echo "deployment.yaml prepared successfully"
