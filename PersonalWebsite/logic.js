const nav = document.querySelectorAll('header .right a')
for (let i = 0; i < nav.length; i++) {
  nav[i].addEventListener('click', function () {
    document.querySelector('header .right .active').classList.remove('active')
    this.classList.add('active')
  })
}

const h3 = document.querySelector('.another .txt h3')
const p1 = document.querySelector('.another .txt p:nth-child(2)')
const p2 = document.querySelector('.another .txt p:nth-child(3)')
const picture = document.querySelector('.another .picture')
picture.addEventListener('mouseenter', function () {
  h3.innerHTML = '作品名称：《春日绮梦》'
  p1.innerHTML = '工具：Photoshop'
  p2.innerHTML = '设计说明：清新治愈系拼贴插画，融合海棠实景、手绘蝴蝶与装饰字体，柔和浅绿底色营造春日温柔氛围，练习图像合成、蒙版调色与装饰性文字设计。'
})
picture.addEventListener('mouseleave', function () {
  h3.innerHTML = '作品名称：《守护蔚蓝，共赴安澜》'
  p1.innerHTML = '工具：Photoshop'
  p2.innerHTML = '设计说明：以深海涡旋、鲸鱼视觉元素传递海洋生态保护主题，采用分层等高线线条营造深海纵深感，英文文案围绕海洋安全、可持续共生展开，属于环保公益类平面海报'
})

// 点击后是否添加类名
const as = document.querySelectorAll('header li a')
as.forEach(item => {
  item.addEventListener('click', function () {
    as.forEach(el => el.classList.remove('active'))
    this.classList.add('active')
  })
})

const h1 = document.querySelector('header h1 a')
h1.addEventListener('click', function () {
  as.forEach(el => el.classList.remove('active'))
})