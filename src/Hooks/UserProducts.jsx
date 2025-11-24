import React, { useEffect, useState } from 'react';

const UserProducts = () => {
    const [products,  setProducts]=useState([]);
    const [isloading,  setIsLoading ]=useState(false)
    useEffect(()=>{
        setIsLoading(false)
        fetch("https://api.escuelajs.co/api/v1/products")
        .then(res=>res.json())
        .then(data=>{
             setProducts (data)
             setIsLoading(false)
        })

    },[])
   
    return{ 
        products,
        isloading
       


    }
};

export default UserProducts;