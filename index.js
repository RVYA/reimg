"use strict"

let clientScreen = {
  width: -1,
  height: -1,
}

let clientImg = {
  width: -1,
  height: -1,
}

let referenceScreen = {
  width: -1,
  height: -1,
}

let referenceImg = {
  width: -1,
  height: -1,
}

;(function () {
  clientScreen.width = window.innerWidth
  clientScreen.height = window.innerHeight

  document.getElementById("clientScrW").textContent = clientScreen.width
  document.getElementById("clientScrH").textContent = clientScreen.height
})()

function _isRefValuesReady() {
  return (
    referenceScreen.width > -1 &&
    referenceScreen.height > -1 &&
    referenceImg.width > -1 &&
    referenceImg.height > -1
  )
}

function _calcClientImgSize() {
  return {
    width: (referenceImg.width * clientScreen.width) / referenceScreen.width,
    height:
      (referenceImg.height * clientScreen.height) / referenceScreen.height,
  }
}

function updateClientImgSize() {
  if (!_isRefValuesReady()) return

  clientImg = _calcClientImgSize()

  document.getElementById("clientImgW").textContent = Math.round(
    clientImg.width,
  )
  document.getElementById("clientImgH").textContent = Math.round(
    clientImg.height,
  )
}

document.getElementById("inpRefScrW").onchange = e => {
  referenceScreen.width = e.target.value
  updateClientImgSize()
}
document.getElementById("inpRefScrH").onchange = e => {
  referenceScreen.height = e.target.value
  updateClientImgSize()
}
document.getElementById("inpRefImgW").onchange = e => {
  referenceImg.width = e.target.value
  updateClientImgSize()
}
document.getElementById("inpRefImgH").onchange = e => {
  referenceImg.height = e.target.value
  updateClientImgSize()
}
