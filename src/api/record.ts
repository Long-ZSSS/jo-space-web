import request from '../utils/request'

export function addStudy(data: any) {
  return request({
    url: '/record/study',
    method: 'post',
    data
  })
}

export function addExercise(data: any) {
  return request({
    url: '/record/exercise',
    method: 'post',
    data
  })
}
