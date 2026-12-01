import React from 'react'
import { Button as BsButton } from 'react-bootstrap'

/**
 * Thin wrapper around react-bootstrap's Button that adds a loading state.
 * Colours and shapes come from the theme (styles/theme.css), so the variants
 * are the usual Bootstrap names: primary, secondary, danger, light.
 *
 *   <Button loading={saving} loadingText="Saving…">Save changes</Button>
 */
const Button = ({ loading = false, loadingText, disabled, icon, children, ...props }) => {
    return (
        <BsButton disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
            {loading ? <span className="sx-spinner sx-spinner--sm" aria-hidden="true" /> : icon}
            {(loading && loadingText) || children}
        </BsButton>
    )
}

export default Button
