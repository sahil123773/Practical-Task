import React from 'react'
import { useSelector } from 'react-redux'
import { fetchProducts } from './productslice'
import { useDispatch } from 'react-redux'
function Products() {
    const dispatch = useDispatch()
    const products = useSelector((state) => state.products.products)
    const status = useSelector((state) => state.products.status)
    const error = useSelector((state) => state.products.error)
    React.useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch]);

    if (status === 'loading') {
        return <div>Loading...</div>
    }

    if(error) {
        return <div>Error: {error}</div>
    }


  return (
    <div>
        <h1>Products</h1>
        <table border="1" cellPadding="5" cellSpacing="0">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Category</th>
                </tr>
            </thead>
            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.title}</td>
                        <td>{product.price}</td>
                        <td>{product.description}</td>
                        <td>{product.category}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      
    </div>
  )
}

export default Products
