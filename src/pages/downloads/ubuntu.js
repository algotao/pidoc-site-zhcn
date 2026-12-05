import clsx from 'clsx';
import { useState, useEffect } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

const OSConfig = {
    rpios: '/img/downloads/rpi_os_bg.svg',
    osimages_text: "Ubuntu 操作系统",
    header_title: "Raspberry Pi 安装 Ubuntu",
    header_desc: "Raspberry Pi 全面支持 Ubuntu 操作系统，为开源开发者提供快速、安全的树莓派部署方案。除官方 Raspberry Pi OS 外，用户可通过 Raspberry Pi Imager 快速安装系统到 microSD 卡，或手动下载兼容各型号的 Ubuntu 系统。本页面提供多系统选择、安装工具及型号兼容性说明，助力开发者灵活配置树莓派设备。",
    osimages_content1: 'Raspberry Pi 支持 Ubuntu，开源开发人员可以快速、安全地启动和运行 Raspberry Pi。',
    osimages_content2: ' 是将操作系统安装到 microSD 卡上并与 Raspberry Pi 配套使用的快速简便方法。您也可以从以下操作系统中进行选择，下载并手动安装。',
    imager_url: { downloadurl: "/downloads", title: "Raspberry Pi Imager", showButton: false, },
    inner_url: [
        { linkto: "#ubuntu-2610", title: "Ubuntu 26.10 *最新*", showButton: false },
        { linkto: "#ubuntu-2604", title: "Ubuntu 26.04.1 LTS *推荐*", showButton: false },
        { linkto: "#ubuntu-2404-lts", title: "Ubuntu 24.04.5 LTS", showButton: false },
        { linkto: "#ubuntu-2204-lts", title: "Ubuntu 22.04.5 LTS", showButton: false },
        { linkto: "#ubuntu-core", title: "Ubuntu Core for IoT", showButton: false },
    ],
    os: [
        {
            id: "ubuntu-2610",
            title: "Ubuntu 26.10",
            desc: "Ubuntu 26.10 是 2026 年 10 月 15 日发布的最新常规版本（过渡版本），提供九个月的安全与维护更新。需要五年长期支持的生产环境请选用 Ubuntu 26.04.1 LTS。",
            extos: [
                {
                    title: "Ubuntu 26.10 Desktop(桌面)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/stonking/release/ubuntu-26.10-preinstalled-desktop-arm64+raspi.img.xz",
                    release_date: "2026-10-15",
                    system: "64位",
                    image_size: "3,460MB",
                    compatible_list: [
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                    ],
                },
                {
                    title: "Ubuntu 26.10 Server(64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/stonking/release/ubuntu-26.10-preinstalled-server-arm64+raspi.img.xz",
                    release_date: "2026-10-15",
                    system: "64位",
                    image_size: "1,592MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },
                    ],
                }
            ],
        },
        {
            id: "ubuntu-2604",
            title: "Ubuntu 26.04.1 LTS (推荐)",
            desc: "Ubuntu 的最新 LTS 版本。LTS 代表长期支持，这意味着五年的免费安全和维护更新。",
            extos: [
                {
                    title: "Ubuntu 26.04.1 Desktop(桌面)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/resolute/release/ubuntu-26.04.1-preinstalled-desktop-arm64+raspi.img.xz",
                    release_date: "2026-08-27",
                    system: "64位",
                    image_size: "3,078MB",
                    compatible_list: [
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                    ],
                },
                {
                    title: "Ubuntu 26.04.1 Server(64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/resolute/release/ubuntu-26.04.1-preinstalled-server-arm64+raspi.img.xz",
                    release_date: "2026-08-26",
                    system: "64位",
                    image_size: "1,528MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },
                    ],
                }
            ],
        },
        {
            id: "ubuntu-2404-lts",
            title: "Ubuntu 24.04.5 LTS",
            desc: "Ubuntu 的上一个 LTS 版本。LTS 代表长期支持，这意味着五年的免费安全和维护更新。",
            extos: [
                {
                    title: "Ubuntu 24.04.5 LTS Desktop(桌面)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/noble/release/ubuntu-24.04.5-preinstalled-desktop-arm64+raspi.img.xz",
                    release_date: "2026-09-08",
                    system: "64位",
                    image_size: "3,292MB",
                    compatible_list: [
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                    ],
                },
                {
                    title: "Ubuntu 24.04.5 LTS Server(64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/noble/release/ubuntu-24.04.5-preinstalled-server-arm64+raspi.img.xz",
                    release_date: "2026-09-08",
                    system: "64位",
                    image_size: "1,369MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },
                    ],
                }
            ],
        },
        {
            id: "ubuntu-2204-lts",
            title: "Ubuntu 22.04.5 LTS",
            desc: "",
            extos: [
                {
                    title: "Ubuntu 22.04.5 LTS Desktop(桌面)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/jammy/release/ubuntu-22.04.5-preinstalled-desktop-arm64+raspi.img.xz",
                    release_date: "2024-09-12",
                    system: "64位",
                    image_size: "2,361MB",
                    compatible_list: [
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                    ],
                },
                {
                    title: "Ubuntu 22.04.5 LTS Server(64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/jammy/release/ubuntu-22.04.5-preinstalled-server-arm64+raspi.img.xz",
                    release_date: "2024-09-12",
                    system: "64位",
                    image_size: "1,039MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                },
                {
                    title: "Ubuntu 22.04.5 LTS Server(32位)",
                    download_url: "https://dl.pidoc.cn/ubuntu/releases/jammy/release/ubuntu-22.04.5-preinstalled-server-armhf+raspi.img.xz",
                    release_date: "2024-09-12",
                    system: "32位",
                    image_size: "997MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                }
            ],
        },
        {
            id: "ubuntu-core",
            title: "Ubuntu Core for IoT",
            desc: "一种不可变的、严格限制的操作系统，专为部署物联网 (IoT) 用例而设计，重点关注安全性和简化维护，Core 24 支持至 2036 年。",
            extos: [
                {
                    title: "Ubuntu Core 26 (64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu-core/26/stable/current/ubuntu-core-26-arm64+raspi.img.xz",
                    release_date: "2026-06-05",
                    system: "64位",
                    image_size: "414MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                },
                {
                    title: "Ubuntu Core 24 (64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu-core/24/stable/current/ubuntu-core-24-arm64+raspi.img.xz",
                    release_date: "2024-06-04",
                    system: "64位",
                    image_size: "329MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "5", url: "https://www.raspberrypi.com/products/raspberry-pi-5/" },
                        { name: "500", url: "https://www.raspberrypi.com/products/raspberry-pi-500/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "CM5", url: "https://www.raspberrypi.com/products/compute-module-5/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                },
                {
                    title: "Ubuntu Core 22 (64位)",
                    download_url: "https://dl.pidoc.cn/ubuntu-core/22/stable/current/ubuntu-core-22-arm64+raspi.img.xz",
                    release_date: "2023-07-17",
                    system: "64位",
                    image_size: "275MB",
                    compatible_list: [
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                },
                {
                    title: "Ubuntu Core 22 (32位)",
                    download_url: "https://dl.pidoc.cn/ubuntu-core/22/stable/current/ubuntu-core-22-armhf+raspi.img.xz",
                    release_date: "2023-07-17",
                    system: "32位",
                    image_size: "257MB",
                    compatible_list: [
                        { name: "2B", url: "https://www.raspberrypi.com/products/raspberry-pi-2-model-b/" },
                        { name: "3B", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b/" },
                        { name: "3B+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-b-plus/" },
                        { name: "3A+", url: "https://www.raspberrypi.com/products/raspberry-pi-3-model-a-plus/" },
                        { name: "4B", url: "https://www.raspberrypi.com/products/raspberry-pi-4-model-b/" },
                        { name: "400", url: "https://www.raspberrypi.com/products/raspberry-pi-400/" },
                        { name: "CM3", url: "https://www.raspberrypi.com/products/compute-module-io-board-v3/" },
                        { name: "CM3+", url: "https://www.raspberrypi.com/products/compute-module-3-plus/" },
                        { name: "CM4", url: "https://www.raspberrypi.com/products/compute-module-4/" },
                        { name: "CM4S", url: "https://www.raspberrypi.com/products/compute-module-4s/" },
                        { name: "Zero 2 W", url: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/" },                            ],
                },
            ],
        }
    ]
}


function OsImages() {
    return (
        <header className={clsx('hero', styles.small_hero)} >
            <div className="row">
                <div className="col col--6">
                    <Heading as="h1" className={clsx('hero__heading', styles.h1_header)}>
                        {OSConfig.osimages_text}
                    </Heading>
                    <p className={clsx("hero__context", styles.all_content)}>&emsp;&emsp;{OSConfig.osimages_content1}</p>
                    <p className={clsx("hero__context", styles.all_content)}>
                        <Link
                            to={OSConfig.imager_url.downloadurl}>
                            {OSConfig.imager_url.title}
                        </Link>
                        {OSConfig.osimages_content2}</p>
                </div>
                <div className={clsx("col col--6", styles.to_bottom)} align="right">
                    <br /><br />
                    <div className={clsx(styles.inner_url_box, styles.all_content)}>
                        下载：<br />
                        {
                            OSConfig.inner_url.map((props, index) => (
                                <button key={index}
                                    type="button"
                                    className="button button--link button--lg"
                                    onClick={() => document.getElementById(props.linkto.slice(1))?.scrollIntoView({ behavior: "smooth" })}>
                                    {props.title}
                                </button>
                            ))
                        }
                    </div>

                </div>
            </div>
        </ header >
    );
}

function OSDownloads(props) {
    return (
        <header className={clsx('hero', styles.short_hero)}>
            <div className='container'>
                <div className="row">
                    <Heading as="h3" className={clsx('hero__heading')}>
                        {props.title}
                    </Heading>
                </div>
                <div className="row">
                    <div className="col col--8">
                        <ul className={styles.info_ul}>
                        <span className={styles.info_li}>兼容：</span>
                            <ul>
                                {
                                    props.compatible_list.map((props, index) => (
                                        <CompatibleList key={index + 1000} {...props} />
                                    ))
                                }
                            </ul>
                            <br />
                            <li className={styles.info_li}>发布日期：{props.release_date}</li>
                            <li className={styles.info_li}>系统：{props.system}</li>
                            <li className={styles.info_li}>大小：{props.image_size}</li>
                        </ul>
                    </div>
                    <div className="col col--4" align="right">
                        <Link className="button button--primary button--lg" to={props.download_url}> &emsp;下载OS&emsp; </Link><br /><br />
                    </div>
                </div>
            </div>
        </header >

    );
}

function OsList({ id, title, desc, desc2, desc3, extos }) {
    return (
        <section id={id}>
            <div className={styles.red_line}></div>
            <header className={clsx('hero', styles.small_hero)}>
                <div className='container'>
                    <div className="row">
                        <div className="col col--4">
                            <Heading as="h2" className={clsx('hero__heading')}>
                                {title}
                            </Heading>
                            {desc != "" && desc != undefined && <p>&emsp;{desc}</p>}
                            {desc2 != "" && desc2 != undefined && <p>&emsp;{desc2}</p>}
                            {desc3 != "" && desc3 != undefined && <p>&emsp;{desc3}</p>}
                        </div>
                        <div className="col col--8">
                            {
                                extos.map((props, index) => (
                                    <OSDownloads key={index + 10000} {...props} />
                                ))
                            }
                        </div>
                    </div>
                </div>
            </header >
        </section>
    );
}

function CompatibleList({ name, url }) {
    return (
        <li className={styles.compatibilities_li}>
            {url != "" &&
                <Link className={styles.compatibilities_btn_s}
                    to={url}>
                    {name}
                </Link>
            }
            {url == "" &&
                <p className={styles.all_content}>{name}</p>
            }
        </li >
    )
}

function sha256Info(sha256) {
    const span = document.getElementById(sha256);
    if (span.style.display === "none" || span.style.display === "") {
        span.style.display = "block";
    } else {
        span.style.display = "none";
    }
}

export default function Home() {
    const { siteConfig } = useDocusaurusContext();
    return (
        <Layout
            title={OSConfig.header_title}
            description={OSConfig.header_desc}>
            <div className={clsx('container', styles.all_header)}>
                <OsImages />
                {
                    OSConfig.os.map((props, index) => (
                        <OsList key={index + 100} {...props} />
                    ))
                }
            </div>
        </Layout>
    );
}