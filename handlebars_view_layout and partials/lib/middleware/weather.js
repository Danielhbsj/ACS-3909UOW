const getWeatherData = () => [
  {
    location: {
      name: 'Winnipeg',
    },
    forecastUrl: 'https://openweathermap.org/city/6183235',
    iconUrl: 'https://api.weather.gov/icons/land/day/tsra,40?size=medium',
    weather: 'Chance Showers And Thunderstorms',
    temp: '2 C',
  },
  {
    location: {
      name: 'Toronto',
    },
    forecastUrl: 'https://openweathermap.org/city/6167865',
    iconUrl: 'https://api.weather.gov/icons/land/day/tsra_sct,50?size=medium',
    weather: 'Scattered Showers And Thunderstorms',
    temp: '-1 C',
  },
  {
    location: {
      name: 'Halifax',
    },
    forecastUrl: 'https://openweathermap.org/city/6324729',
    iconUrl: 'https://api.weather.gov/icons/land/day/tsra,90?size=medium',
    weather: 'Showers And Thunderstorms',
    temp: '6 C',
  },
]

const weatherMiddleware = (req, res, next) => {
  if(!res.locals.partials) res.locals.partials = {}
  res.locals.partials.weatherContext = getWeatherData()
  next()
}

module.exports = weatherMiddleware
