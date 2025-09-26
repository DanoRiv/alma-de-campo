import Image from 'next/image'

type Props = {
  color: string,
  width?: number,
  height?: number
}

export default function Logo({color, width = 100, height= 100}: Props) {
  return (
      <Image
      src={color.toLowerCase()=== 'white' ? '/white-logo.png' : '/black-logo.png'}
      alt='Alma de Campo Logo'
      width={width}
      height={height}
      />
  )
}
