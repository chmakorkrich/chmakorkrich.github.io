#!/usr/bin/env bash
# Run the Hexo development server.

host="127.0.0.1"
port="4000"

help() {
  echo "Usage:"
  echo
  echo "   bash tools/run.sh [options]"
  echo
  echo "Options:"
  echo "     -H, --host [HOST]    Host to bind to."
  echo "     -P, --port [PORT]    Port to listen on."
  echo "     -h, --help           Print this help information."
}

while (($#)); do
  opt="$1"
  case $opt in
  -H | --host)
    host="$2"
    shift 2
    ;;
  -P | --port)
    port="$2"
    shift 2
    ;;
  -h | --help)
    help
    exit 0
    ;;
  *)
    echo -e "> Unknown option: '$opt'\n"
    help
    exit 1
    ;;
  esac
done

echo "Starting Hexo at http://$host:$port"
npm run server -- --ip "$host" --port "$port"
