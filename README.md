# 礼物推荐与生日清单网站

一个用于发现礼物、创建生日清单并分享给朋友的网站。

## 功能特性
- 发现礼物：浏览各种分类的礼物推荐
- 我的清单：创建和管理生日礼物清单
- 制作贺卡：自定义生日贺卡
- 分享功能：生成分享链接，让朋友查看你的礼物清单

## 部署方式

### 手动部署到GitHub Pages

1. **创建GitHub仓库**
   - 访问 [GitHub](https://github.com/) 并登录
   - 点击右上角「New」创建新仓库
   - 填写仓库名称（如：gift-recommendation）
   - 选择「Public」公开仓库
   - 点击「Create repository」

2. **上传文件**
   - 进入仓库主页面
   - 点击「Add file」→「Upload files」
   - 选择项目目录中的以下文件：
     - index.html
     - script.js
     - styles.css
   - 填写提交信息（如：「Initial commit」）
   - 点击「Commit changes」

3. **启用GitHub Pages**
   - 进入仓库「Settings」
   - 点击左侧「Pages」
   - 在「Source」部分：
     - 选择「Deploy from a branch」
     - 选择分支：`main`
     - 选择文件夹：`/(root)`
   - 点击「Save」

4. **访问网站**
   - 部署成功后，你将获得一个网址：
     ```
     https://yourusername.github.io/gift-recommendation/
     ```

### 分享清单
- 创建清单后，点击「分享」按钮
- 生成的分享链接格式：
  ```
  https://yourusername.github.io/gift-recommendation/?list=1234567890
  ```

## 注意事项
- 由于使用localStorage存储数据，清单数据保存在浏览器本地
- 要实现真正的跨设备共享，需要将数据迁移到云数据库

## 技术栈
- HTML5
- CSS3
- JavaScript
- Font Awesome 图标库