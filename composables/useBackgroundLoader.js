export const useBackgroundLoader = (defaultImage = '/images/homeImg.jpg') => {
  const imageLoaded = ref(false)
  const currentBackground = ref(defaultImage)

  const loadImage = (src) => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        currentBackground.value = src
        imageLoaded.value = true
        resolve()
      }
      img.onerror = () => {
        currentBackground.value = defaultImage
        imageLoaded.value = true
        reject()
      }
      img.src = src
    })
  }

  const setBackgroundImage = async (path) => {
    imageLoaded.value = false
    
    let imagePath = defaultImage
    switch(path) {
      case '/':
      case '/home':
        imagePath = '/images/homeImg.jpg'
        break
      case '/calculator':
        imagePath = '/images/calcImage.jpeg'
        break
      case '/services':
        imagePath = '/images/services.jpg'
        break
      case '/delivery':
        imagePath = '/images/delivery.jpg'
        break  
      case '/about':
        imagePath = '/images/about.jpg'
        break
      case '/portfolio':
        imagePath = '/images/portfolio.jpg'
        break
      case '/contacts':
        imagePath = '/images/contacts.jpeg'
        break
      case '/roofing':
        imagePath = '/images/roofing1.jpg'
        break
      case '/insulation':
        imagePath = '/images/insulation6.jpg'
        break
      case '/waterproofing':
        imagePath = '/images/waterproofing5.jpg'
        break  
      case '/facade':
        imagePath = '/images/facade4.jpg'
        break
      default:
        imagePath = defaultImage
    }
    
    try {
      await loadImage(imagePath)
    } catch {
      // Ошибка загрузки уже обработана в loadImage
    }
  }

  return {
    imageLoaded,
    currentBackground,
    setBackgroundImage
  }
}