const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const getDelay = (speed) => {
  return Math.floor(800 - ((speed/100) * 750)) // Match the sorting delay formula
}

const waitForResume = async (getIsPlaying) => {
  while (!getIsPlaying()) {
    await new Promise(resolve => setTimeout(resolve, 50))
  }
}

export const linearSearch = async (array, target, setCurrentIndex, getIsPlaying, getSpeed) => {
  for (let i = 0; i < array.length; i++) {
    if (!getIsPlaying()) await waitForResume(getIsPlaying)
    
    setCurrentIndex(i)
    await new Promise(resolve => setTimeout(resolve, getDelay(getSpeed())))
    
    if (array[i] === target) {
      return i
    }
  }
  return -1
}

export const binarySearch = async (array, target, setCurrentIndex, getIsPlaying, getSpeed) => {
  let left = 0
  let right = array.length - 1
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    if (!getIsPlaying()) await waitForResume(getIsPlaying)
    
    setCurrentIndex(mid)
    await new Promise(resolve => setTimeout(resolve, getDelay(getSpeed())))
    
    if (array[mid] === target) {
      return mid
    }
    
    if (array[mid] < target) {
      left = mid + 1
    } else {
      right = mid - 1
    }
  }
  
  return -1
}

export const jumpSearch = async (array, target, setCurrentIndex, getIsPlaying, getSpeed) => {
  const n = array.length
  if (n === 0) return -1

  const step = Math.floor(Math.sqrt(n))
  let prev = 0
  let curr = Math.min(step, n) - 1

  while (array[curr] < target) {
    if (!getIsPlaying()) await waitForResume(getIsPlaying)
    setCurrentIndex(curr)
    await delay(getDelay(getSpeed()))

    prev = curr + 1
    if (prev >= n) return -1
    curr = Math.min(prev + step - 1, n - 1)
  }

  for (let i = prev; i <= curr; i++) {
    if (!getIsPlaying()) await waitForResume(getIsPlaying)
    setCurrentIndex(i)
    await delay(getDelay(getSpeed()))
    if (array[i] === target) return i
  }

  return -1
}

export const interpolationSearch = async (array, target, setCurrentIndex, getIsPlaying, getSpeed) => {
  let low = 0
  let high = array.length - 1

  while (low <= high && target >= array[low] && target <= array[high]) {
    if (!getIsPlaying()) await waitForResume(getIsPlaying)

    if (low === high) {
      setCurrentIndex(low)
      await delay(getDelay(getSpeed()))
      return array[low] === target ? low : -1
    }

    const pos =
      low +
      Math.floor(
        ((target - array[low]) * (high - low)) / (array[high] - array[low])
      )

    setCurrentIndex(pos)
    await delay(getDelay(getSpeed()))

    if (array[pos] === target) return pos
    if (array[pos] < target) low = pos + 1
    else high = pos - 1
  }

  return -1
}

export const getSearchAlgorithm = (name) => {
  const algorithms = {
    'linear-search': linearSearch,
    'binary-search': binarySearch,
    'jump-search': jumpSearch,
    'interpolation-search': interpolationSearch
  }
  return algorithms[name]
}
