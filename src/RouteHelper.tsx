import Home from './Home'
import Product from './Product'

interface RouteHelperProps {
  home: boolean
}

const RouteHelper = ({home}: RouteHelperProps) => {
    return home ? <Home /> : <Product />
}

export default RouteHelper