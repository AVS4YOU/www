import React, {useEffect, useState} from "react";

import Link from '../../components/link';

import product1 from '../../images/avs-special-offer/video-editor-special-offer.webp'
import product2 from '../../images/avs-special-offer/audio-editor-special-offer.webp'
import product3 from '../../images/avs-special-offer/video-converter-special-offer.webp'
import product4 from '../../images/avs-special-offer/audio-converter-special-offer.webp'
import product5 from '../../images/avs-special-offer/remaker-special-offer.webp'
import products from '../../images/avs-special-offer-autumn/products-full.webp'

import leaf3 from "../../images/avs-special-offer-autumn/leaf3.webp";
import leaf9 from "../../images/avs-special-offer-autumn/leaf9.webp";
import leaf10 from "../../images/avs-special-offer-autumn/leaf10.webp";
import styles from "./productsSection.module.scss";

const list = [
    {
        img: product1,
        title: 'AVS Video Editor',
        desc: 'Powerful video editing program for Windows with basic and pro editing tools',
        list: [
            'Make stunning videos with music and effects',
            'Record video or capture screen',
            'Turn your photos into vivid slideshows',
            'Enhance the quality of your video',
            'Create engaging video projects, tutorials and demos'
        ],
        href: "https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe",
        id: 'download-avs-video-editor_avs-special-offer-autumn'
    },
    {
        img: product2,
        title: 'AVS Audio Editor',
        desc: 'Professional level audio editing and recording software',
        list: [
            'Record audio from microphone, Line In, Vinyl records',
            'Create an amazing audio mix',
            'Improve your sound quality',
            'Remove noise, apply 20+ special effects and filters',
            'Multitrack audio editing'
        ],
        href: "https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe",
        id: 'download-avs-audio-editor_avs-special-offer-autumn'
    },
    {
        img: product3,
        title: 'AVS Video Converter',
        desc: 'All-in-one video converter with basic editing features',
        list: [
            'Convert and compress all key video formats',
            'Use ready conversion presets for modern gadgets',
            'Cut, trim, merge video files together',
            'Export audio from video in MP3/WAV',
            'Adjust aspect ratio, apply effects'
        ],
        href: "https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe",
        id: 'download-avs-video-converter_avs-special-offer-autumn'
    },
    {
        img: product4,
        title: 'AVS Audio Converter',
        desc: 'Feature-rich audio conversion program for Windows',
        list: [
            'Convert audio files to MP3, WAV, WMA, M4A, FLAC, OGG, etc',
            'Grab audio from CD disks to store soundtracks on your PC',
            'Edit audio tags to update metadata and enable tracks grouping',
            'Create your own audiobooks',
            'Make customized ringtones for iPhone'
        ],
        href: "https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe",
        id: 'download-avs-audio-converter_avs-special-offer-autumn'
    },
    {
        img: product5,
        title: 'AVS Video ReMaker',
        desc: 'A fast video editor to make edits without changing the original video file format',
        list: [
            'Cut and delete unnecessary parts',
            'Change scene sequence in all popular video formats',
            'Transfer video from camcorders and video cameras to hard drive',
            'Create home video DVDs or Blu-ray discs',
        ],
        href: "https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe",
        id: 'download-avs-video-remaker_avs-special-offer-autumn'
    },
]

export const ProductsSection = () => {
    const [shift, setShift] = useState(0)
    useEffect(() => {
        window.addEventListener('scroll', (e) => {
            setShift(+(window.scrollY / 50).toPrecision(3))
        })
    }, [])
    return (
        <section className={styles.products} style={{ "--leaf-shift": `${shift}px` }}>
            <div className={styles.productsContainer}>
                <div className={styles.productsHeading}>
                    <h2 className={styles.productsHeadingTitle}>AVS4YOU Full Pack</h2>
                    <span className={styles.productsHeadingDescWrapper}>
                        <p className={styles.productsHeadingDesc1}>
                            Get 70% OFF on AVS4YOU Full Pack for
                        </p>
                        <p className={styles.productsHeadingDesc2}>$79</p>
                        <p className={styles.productsHeadingDesc3}>$279</p>
                    </span>
                    <p className={styles.productsHeadingAbout}>
                        A complete set of programs for working with video files, slideshows and soundtracks. Manage your
                        video/audio collections, improve their quality and create stunning video projects!
                    </p>
                    <div className={styles.productsHeadingButtonsWrapper}>
                        <a className={styles.productsHeadingButton1} id="download-now_special-offer-autumn" href="https://downloads.avs4you.com/distributives/AVSInstallPack_x64.exe">Download now</a>
                        <Link className="buy-now" id="buy-now2_special-offer-autumn" to="/register.aspx">
                            Buy NOW
                        </Link>
                    </div>
                </div>
                <img src={products} />
                <ul className={styles.productsList}>
                    {
                        list.map(item => (
                            <li className={styles.productsItem} key={item.title}>
                                <img className={styles.productsItemImg} src={item.img}/>
                                <div className={styles.productsItemBox}>
                                    <h3 className={styles.productsItemTitle}>{item.title}</h3>
                                    <p className={styles.productsItemDesc}>{item.desc}</p>
                                    <ul className={styles.productsItemList}>
                                        {
                                            item.list.map(name => <li className={styles.productsItemListItem} key={name}>{name}</li>)
                                        }
                                    </ul>
                                    <a className={styles.productsItemLink} id={item.id} href={item.href}>Download now</a>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <img className={`${styles.productsLeaf} leaf10 leaf`} src={leaf10} />
            <img className={`${styles.productsLeaf} leaf3 leaf`} src={leaf3} />
            <img className={`${styles.productsLeaf} leaf9 leaf`} src={leaf9} />
            <img className={`${styles.productsLeaf} leaf10-reverted leaf`} src={leaf10} />
            <img className={`${styles.productsLeaf} leaf3-reverted leaf`} src={leaf3} />
            <img className={`${styles.productsLeaf} leaf9-reverted leaf`} src={leaf9} />
            <img className={`${styles.productsLeaf} leaf10-copy leaf`} src={leaf10} />
            <img className={`${styles.productsLeaf} leaf3-copy leaf`} src={leaf3} />
        </section>
    )
}
