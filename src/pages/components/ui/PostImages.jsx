import React from 'react'
import { mediaUrl } from '../../../utils/media'
import '../css/PostImages.css'

const MAX_VISIBLE = 4

/**
 * Image grid for a post. Lays out 1 to 4 images:
 *   1: one wide image        2: side by side
 *   3: one tall + two small  4: 2 x 2
 * If a post somehow has more than 4, the 4th tile shows a "+N" badge.
 *
 * `images` is the post's `post_images` array ({ image: "/media/..." }) or plain URLs.
 */
const PostImages = ({ images }) => {
    const sources = (images || [])
        .map((item) => (typeof item === 'string' ? item : item?.image))
        .filter(Boolean)

    if (sources.length === 0) return null

    const visible = sources.slice(0, MAX_VISIBLE)
    const hidden = sources.length - visible.length

    return (
        <div
            className={`post-images post-images--${visible.length}`}
            role="group"
            aria-label={`${sources.length} ${sources.length === 1 ? 'photo' : 'photos'}`}
        >
            {visible.map((src, index) => (
                <div className="post-images__cell" key={index}>
                    <img
                        src={mediaUrl(src)}
                        alt={`Photo ${index + 1} of ${sources.length}`}
                        loading="lazy"
                        decoding="async"
                    />
                    {hidden > 0 && index === visible.length - 1 && (
                        <span className="post-images__more">+{hidden}</span>
                    )}
                </div>
            ))}
        </div>
    )
}

export default PostImages
