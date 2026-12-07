import Image from 'next/image'

function NotFoundPage() {
	return (
        <div className="not-found-page">
            <Image
                src="https://http.cat/404.jpg"
                width={800}
                height={600}
                alt="404 not found image, featuring a cat."
                loading="eager"
            />
        </div>
    );
}

export default NotFoundPage