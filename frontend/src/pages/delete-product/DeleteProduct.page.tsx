import React from 'react'
import './delete-product.scss'
import { Button } from '@mui/material'
import axios from "axios"
import { useNavigate, useParams } from 'react-router-dom'
import { baseUrl } from '../../constants/url.constants'

const DeleteProduct : React.FC = () => {
  const redirect = useNavigate()
  const { id } = useParams()

  const handleDeleteBtnClick = () => {
      axios
      .delete(`${baseUrl}/${id}`)
      .then((response) => redirect("/products", { state: { message: "Product Deleted Sucessfully" } }))
      .catch((error) => alert("Error"))
    }
  
    const handleBackBtnClick = () => {
      redirect("/products");
    }

  return (
    <div className="delete-product">
        <h2>Delete Product</h2>
        <h4>Are you sure you want to delete this product?</h4>
      <div>
        <Button variant="outlined" color="error" onClick={handleDeleteBtnClick}>
          Yes, delete it.
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={handleBackBtnClick}
        >
          Back
        </Button>
      </div>
    </div>
  );
}

export default DeleteProduct