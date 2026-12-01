import React from 'react'

/**
 * Spinner. Sizes: sm (inside buttons), md (default), lg.
 *   <Loading />                       centered block
 *   <Loading fullPage />              fills the content area (route guards)
 *   <Loading inline size="sm" />      sits in a line of text
 */
const Loading = ({ size = 'md', label = 'Loading', fullPage = false, inline = false }) => {
    const classes = ['sx-loading', inline && 'sx-loading--inline', fullPage && 'sx-loading--page']
        .filter(Boolean)
        .join(' ')

    return (
        <div className={classes} role="status" aria-live="polite">
            <span className={`sx-spinner sx-spinner--${size}`} aria-hidden="true" />
            <span className="visually-hidden">{label}</span>
        </div>
    )
}

export default Loading
