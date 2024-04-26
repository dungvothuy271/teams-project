dir_to_remove="../public/teams-project/"

# 确保路径存在且正确
if [ -d "$dir_to_remove" ]; then
  # 使用rm -rf命令删除目录及其所有内容
  rm -rf "$dir_to_remove"
  echo "Directory '$dir_to_remove' and its contents have been removed."
else
  echo "The directory '$dir_to_remove' does not exist."
fi


cp -r ./build/ ../public/teams-project/
