import Link from 'next/link';


export default function Page() {
  return (
    <>
        <div className="h-[100vh] flex justify-center items-center">
            <div className="flex gap-[50px] items-center">
                <Link href='/todoshka'  className="p-[10px] rounded-[10px] font-bold text-[15px] bg-black text-white">TO TODOSHKA</Link>
            </div>
        </div>
    
    </>
)
}