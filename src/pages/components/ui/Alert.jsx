import React from 'react'

/**
 * Inline message. Use variant="danger" for errors and "info" for notices.
 *   {error && <Alert>{error}</Alert>}
 */
const Alert = ({ variant = 'danger', children }) => {
    if (!children) return null
    return (
        <div className={`sx-alert sx-alert--${variant}`} role={variant === 'danger' ? 'alert' : 'status'}>
            <div>{children}</div>
        </div>
    )
}

export default Alert
