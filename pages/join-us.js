import React, { Fragment } from 'react'
import Head from 'next/head'

import { useTranslations } from 'next-intl'

import Banner23 from '../components/banner23'
import BlogPostHeader2 from '../components/blog-post-header2'
import Banner14 from '../components/banner14'

const JoinUs = (props) => {
  return (
    <>
      <div className="join-us-container">
        <Head>
          <title>Join-us - Lab Website</title>
          <meta property="og:title" content="Join-us - Lab Website" />
          <link
            rel="canonical"
            href="https://jaunty-gummy-crow-9dzyq6.teleporthq.app/join-us"
          />
        </Head>
        <Banner23
          heading1={
            <Fragment>
              <span className="join-us-text1">
                Join a Research Study Today!
              </span>
            </Fragment>
          }
          video1Src="https://videos.pexels.com/video-files/3196602/3196602-hd_1920_1080_25fps.mp4"
        ></Banner23>
        <BlogPostHeader2
          blogPostTitle={
            <Fragment>
              <span className="join-us-text2">PMADS Project</span>
            </Fragment>
          }
          rootClassName="blog-post-header2root-class-name"
        ></BlogPostHeader2>
        <Banner14></Banner14>
      </div>
      <style jsx>
        {`
          .join-us-container {
            width: 100%;
            display: flex;
            min-height: 100vh;
            align-items: center;
            flex-direction: column;
            justify-content: flex-start;
          }
          .join-us-text1 {
            color: rgb(255, 255, 255);
            display: inline-block;
            font-size: 64px;
            text-transform: capitalize;
          }
          .join-us-text2 {
            color: var(--color-accent);
            display: inline-block;
          }
        `}
      </style>
    </>
  )
}

export default JoinUs
