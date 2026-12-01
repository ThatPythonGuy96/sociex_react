import React, { useState } from 'react'
import { Modal, Form } from 'react-bootstrap'
import { FaXmark } from 'react-icons/fa6'
import api from '../../../api'
import { useNavigate } from 'react-router-dom'
import Button from './Button'
import '../css/Post.css'

const MAX_IMAGES = 4;

const PostModal = ({show, setShow}) => {
	const navigate = useNavigate()
	const [caption, setCaption] = useState("")
	const [images, setImages] = useState([])
	const [posting, setPosting] = useState(false)
	const [previews, setPreviews] = useState([]);

	const reset = () => {
		previews.forEach((url) => URL.revokeObjectURL(url))
		setCaption("")
		setImages([])
		setPreviews([])
	}

	const handleClose = () => {
		setShow(false)
	}

	const handleImageChange = (e) => {
		// Keep at most MAX_IMAGES, even if several files are picked at once
		const files = Array.from(e.target.files).slice(0, Math.max(MAX_IMAGES - images.length, 0));
		e.target.value = ""
		if (files.length === 0) return;
		setImages((prev) => [...prev, ...files]);
		setPreviews((prev) => [...prev, ...files.map((file) => URL.createObjectURL(file))]);
	};

	const removeImage = (index) => {
		URL.revokeObjectURL(previews[index])
		setImages(images.filter((_, i) => i !== index));
		setPreviews(previews.filter((_, i) => i !== index));
	};

	function submitPost(){
		const formData = new FormData();
		formData.append("caption", caption);

		images.forEach((image) => {
			formData.append("images", image);
		});
		setPosting(true)
		api.post('api/post/create/', formData)
		.then(res => {
			navigate(`/post/${res.data.id}`)
			setShow(false)
			setPosting(false)
			reset()
		})
		.catch(err => {
			console.log(err.message)
			setPosting(false)
		})
    }

    return (
		<Modal show={show} onHide={handleClose} size="lg" centered>
			<Modal.Header>
				<Modal.Title>Create post</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				<Form encType="multipart/form-data" onSubmit={(e) => e.preventDefault()}>
					<Form.Group className="mb-3" controlId="postCaption">
						<Form.Label>Caption</Form.Label>
						<Form.Control as="textarea" rows={3} placeholder="What's on your mind?" autoFocus value={caption} onChange={(e) => setCaption(e.target.value)}/>
					</Form.Group>

					{previews.length > 0 &&
						<div className="upload-previews">
							{previews.map((preview, index) => (
								<div className="upload-previews__item" key={preview}>
									<img src={preview} alt={`Selected photo ${index + 1}`} />
									<button type="button" className="upload-previews__remove" onClick={() => removeImage(index)} aria-label={`Remove photo ${index + 1}`}>
										<FaXmark aria-hidden="true" />
									</button>
								</div>
							))}
						</div>
					}

					<Form.Group className="mb-1" controlId="postImages">
						<Form.Label>Photos</Form.Label>
						<Form.Control type="file" accept="image/*" multiple onChange={handleImageChange} disabled={images.length >= MAX_IMAGES}/>
						<p className="upload-hint">{images.length} of {MAX_IMAGES} photos added</p>
					</Form.Group>
				</Form>
			</Modal.Body>
			<Modal.Footer>
				<Button variant="secondary" onClick={handleClose} disabled={posting}>Cancel</Button>
				<Button variant="primary" onClick={submitPost} loading={posting} loadingText="Posting…" disabled={!caption.trim() && images.length === 0}>Post</Button>
			</Modal.Footer>
		</Modal>
    )
}

export default PostModal
