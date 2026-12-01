import React, { useState, useEffect } from 'react'
import '../components/css/Post.css'
import api from '../../api'
import PostItem from './PostItem'
import RePost from './RePost'
import LoaderContainer from '../components/LoaderContainer'
import Alert from '../components/ui/Alert'

const Feeds = () => {

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        setLoading(true)
        api.get('api/feeds')
        .then(res => {
            console.log(res.data);
            setPosts(res.data)
            setLoading(false)
            setError("")
        })
        .catch(err => {
            console.log(err.message)
            setLoading(false)
            setError(err.message)
        })
    }, [])

    if (loading) return <LoaderContainer />

    return (
        <div className='container mt-4 sx-column'>
            {error ? (
                <Alert>Couldn't load your feed ({error}). Refresh the page to try again.</Alert>
            ) : posts.length === 0 ? (
                <p className='text-center text-muted py-5'>No posts yet. Follow people or share your first post.</p>
            ) : (
                posts.map((post) =>
                    post.reposted_post ? (
                        <RePost key={post.id} post={post} loading={loading} error={error} />
                    ) : (
                        <PostItem key={post.id} post={post} loading={loading} error={error} />
                    )
                )
            )}
        </div>
    )
}

export default Feeds
