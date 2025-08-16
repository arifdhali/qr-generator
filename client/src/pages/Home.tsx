import axios from 'axios';
import { useState, type ChangeEvent, type FormEvent } from 'react'
import QR from '../components/QR';

const Home = () => {
    const [input, setInput] = useState<{ url: string }>({ url: "" });
    const [error, setError] = useState<{ url: boolean; message: string }>({ url: false, message: '' });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [QRPath, setQRPath] = useState<{ path: string }>({ path: "" });
    const validURL = (url: string) => {
        try {
            const parsed = new URL(url);
            return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
            return false;
        }
    }
    const handleInput = (e: ChangeEvent) => {
        const v = (e.target as HTMLInputElement).value;
        setInput(prev => ({ ...prev, url: v }))
        if (!validURL(v)) {
            setError({ url: true, message: 'Enter a valid URL' })
        } else {
            setError({ url: false, message: '' });
        }
    }
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            setIsLoading(true)
            let response = await axios.post(`${import.meta.env.VITE_BASE_URL}/generate`, input);
            if (response.data.status) {
                setQRPath({ path: response.data.path });
                setInput({ url: "" })
            }
        } catch (er: any) {
            console.log(er)
        } finally {
            setIsLoading(false)
            console.log(QRPath)
        }
    }
    return (
        <section className='content gradient d-flex align-items-center justify-content-center'>
            <div className="container">
                <div className="row align-items-center justify-content-between">
                    <div className="col-md-6">
                        <h1 className='fw-bold text-white'><span>QR</span> Gene<span>ra</span>tor</h1>
                        <p className='fs-4 mb-5 mt-3'>Create stunning QR codes instantly with our beautiful generator</p>
                        <form onSubmit={handleSubmit} className="input-container bg-dark p-4 rounded-3">
                            <h3 className='mb-2 text-white fs-5'><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#139cf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles w-5 h-5 text-accent" data-lov-id="src/components/QRGenerator.tsx:71:16" data-lov-name="Sparkles" data-component-path="src/components/QRGenerator.tsx" data-component-line="71" data-component-file="QRGenerator.tsx" data-component-name="Sparkles" data-component-content="%7B%22className%22%3A%22w-5%20h-5%20text-accent%22%7D"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"></path><path d="M20 3v4"></path><path d="M22 5h-4"></path><path d="M4 17v2"></path><path d="M5 18H3"></path></svg> Enter your text or URL</h3>
                            <input onChange={handleInput} name='url' value={input.url} type="text" placeholder="https://example.com" className={`form-control ${input.url && 'border-danger'}`} />
                            {
                                error.url && <span className='text-danger'>{error.message}</span>
                            }
                            <button type="submit" className='gradient border-0 w-100 text-white p-2 rounded-2 mt-3 fs-5 fw-semibold'>{isLoading ? `Generating... `: `Generate QR Code`}</button>
                        </form>
                    </div>
                    <div className="col-md-5">
                        <QR qrpath={QRPath.path} isLoading={isLoading} />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home
