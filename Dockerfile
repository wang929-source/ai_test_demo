# 使用官方 nginx 镜像
FROM nginx:alpine

# 删除默认 nginx 网站内容
RUN rm -rf /usr/share/nginx/html/*

# 拷贝打包后的前端资源到 nginx 的默认目录
COPY dist/ /usr/share/nginx/html/

# 可选：如果你有自定义 nginx 配置文件
# COPY nginx.conf /etc/nginx/nginx.conf

# 默认使用 80 端口
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
