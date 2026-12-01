import React from 'react'

// Skeleton of a post card. Pass announce={false} when several are rendered
// together and a parent already announces the loading state.
const Loader = ({ announce = true }) => {
    return (
        <div className="feed shad" aria-hidden={!announce || undefined}>
            {announce && <span className="visually-hidden" role="status">Loading post</span>}
            <div className="d-flex align-items-center gap-2 p-3 border-bottom" aria-hidden="true">
                <span className="sx-skel sx-skel--avatar" />
                <div className="flex-grow-1 d-grid gap-2">
                    <span className="sx-skel" style={{ width: '28%' }} />
                    <span className="sx-skel sx-skel--sm" style={{ width: '16%' }} />
                </div>
            </div>
            <div className="p-3 d-grid gap-2" aria-hidden="true">
                <span className="sx-skel" style={{ width: '82%' }} />
                <span className="sx-skel" style={{ width: '56%' }} />
                <span className="sx-skel sx-skel--image mt-2" />
            </div>
            <div className="d-flex gap-2 px-3 py-2 border-top" aria-hidden="true">
                <span className="sx-skel sx-skel--pill" />
                <span className="sx-skel sx-skel--pill" />
                <span className="sx-skel sx-skel--pill" />
            </div>
        </div>
    )
}

export default Loader
