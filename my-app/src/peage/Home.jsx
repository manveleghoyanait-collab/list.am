import React from 'react'
import TopBar from '../component/TopBar'
import Header from '../component/Header'
import Category from '../component/category'
import Promo from '../component/Promo'
import Story from '../component/Story'
import Product from '../component/Product'
import Cars from '../component/Cars'
import Home from '../component/Home'


export default function HomePage() {
    return (
        <>
            <div className="min-h-screen">
                <TopBar />
                <Header />
                <Category />
                <Promo />
                <Story />
                <Product />
                <Cars />
                <Home />

            </div>
        </>
    )
}
