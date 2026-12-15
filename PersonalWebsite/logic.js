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

const nav = document.querySelectorAll('header .right a')
for (let i = 0; i < nav.length; i++) {
  nav[i].addEventListener('click', function () {
    document.querySelector('header .right .active').classList.remove('active')
    this.classList.add('active')
  })
}

// 复制联系方式
document.querySelectorAll('.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy
    try {
      await navigator.clipboard.writeText(text)
      btn.textContent = '已复制'
    } catch (e) {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
      btn.textContent = '已复制'
    }
    setTimeout(() => { btn.textContent = '复制' }, 1600)
  })
})