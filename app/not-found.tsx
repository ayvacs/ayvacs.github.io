import Image from 'next/image'

function NotFoundPage() {
	return (<>
        <div className="flex justify-center items-center w-full">
            <Image
                src="https://http.cat/404.jpg"
                width={800}
                height={600}
                alt="Cat"
                loading="eager"
            />
        </div>
        <style>{` html, body { background-color: black; }`}</style>
    </>)
}

export default NotFoundPage