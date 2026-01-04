import request from '../utils/request'

export function getProducts() {
  return request({
    url: '/points/products',
    method: 'get'
  })
}

export function addProduct(data: any) {
  return request({
    url: '/points/products',
    method: 'post',
    data
  })
}

export function getBalance() {
  return request({
    url: '/points/balance',
    method: 'get'
  })
}

export function getHistory() {
  return request({
    url: '/points/history',
    method: 'get'
  })
}

export function exchangeProduct(productId: number) {
  return request({
    url: '/points/exchange',
    method: 'post',
    params: { productId }
  })
}
