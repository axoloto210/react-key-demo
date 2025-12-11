#!/bin/bash

# デフォルトは10000アイテム
COUNT=${1:-10000}

echo "Generating array with $COUNT items..."

# const.tsファイルのパス
CONST_FILE="./src/const.ts"

# ファイルのヘッダーを書き込み
cat > "$CONST_FILE" << EOF
import type { ExampleItem } from "./types";

// Generated with $COUNT items
export const EXAMPLE_ARRAY = [
EOF

# 各アイテムを生成
for i in $(seq 1 $COUNT); do
  echo "  { id: $i, name: \"Item $i\" }," >> "$CONST_FILE"
done

# ファイルのフッターを書き込み
cat >> "$CONST_FILE" << EOF
] satisfies ExampleItem[];
EOF

echo "✓ Generated $COUNT items in $CONST_FILE"
