import React from 'react'
import Loader from './Loader'

// Feed skeleton: three post cards in the same centered column as the real feed.
const LoaderContainer = () => {
    return (
        <div className="container mt-4 sx-column" role="status">
            <span className="visually-hidden">Loading posts</span>
            <Loader announce={false} />
            <Loader announce={false} />
            <Loader announce={false} />
        </div>
    )
}

export default LoaderContainer
