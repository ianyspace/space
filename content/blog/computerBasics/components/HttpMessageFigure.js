import React from 'react';
import PropTypes from 'prop-types';

import styles from './HttpMessageFigure.module.scss';

const cx = (...names) => names.map((name) => styles[name]).filter(Boolean).join(' ');

/**
 * HTTP 请求报文与响应报文结构图解。
 *
 * 顶部展示一次完整 HTTP 通信链路，下方左右对照拆解请求报文与响应报文的四段式结构：
 * 起始行（请求行 / 状态行）+ 头部字段 + 空行（CRLF）+ 消息体。
 */
const HttpMessageFigure = function ({ caption = '' }) {
  return (
    <div className={styles.httpm}>
      {/* 一次完整通信链路 */}
      <div className={styles['httpm-flow']}>
        <span className={cx('httpm-step', 'httpm-step-client')}>客户端</span>
        <span className={styles['httpm-arrow']}>── TCP 建连 ──▶</span>
        <span className={cx('httpm-step', 'httpm-step-req')}>发送请求报文</span>
        <span className={styles['httpm-arrow']}>──▶</span>
        <span className={cx('httpm-step', 'httpm-step-server')}>服务端</span>
        <span className={styles['httpm-arrow']}>──▶</span>
        <span className={cx('httpm-step', 'httpm-step-res')}>返回响应报文</span>
        <span className={styles['httpm-arrow']}>──▶</span>
        <span className={styles['httpm-step']}>复用 / 关闭</span>
      </div>

      {/* 左右对照：请求报文 vs 响应报文 */}
      <div className={styles['httpm-grid']}>
        {/* 请求报文 */}
        <div className={cx('httpm-card', 'httpm-req')}>
          <div className={styles['httpm-head']}>
            <span className={styles['httpm-badge']}>Request</span>
            <span className={styles['httpm-title']}>请求报文结构</span>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>① 请求行</span>
              <span className={styles['httpm-part-hint']}>方法 · 路径 · 版本</span>
            </div>
            <div className={styles['httpm-line']}>
              <span className={cx('httpm-tok', 'httpm-tok-accent')}>POST</span>
              <span className={styles['httpm-tok']}>/api/order</span>
              <span className={styles['httpm-tok-muted']}>HTTP/1.1</span>
            </div>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>② 请求头</span>
              <span className={styles['httpm-part-hint']}>Key: Value 元信息</span>
            </div>
            <div className={styles['httpm-kv-list']}>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Host:</span>
                <span className={styles['httpm-v']}>api.example.com</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Content-Type:</span>
                <span className={styles['httpm-v']}>application/json</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Content-Length:</span>
                <span className={styles['httpm-v']}>42</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Authorization:</span>
                <span className={styles['httpm-v']}>Bearer eyJhbGci...</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Cookie:</span>
                <span className={styles['httpm-v']}>sessionId=abc123</span>
              </div>
            </div>
          </div>

          <div className={styles['httpm-crlf']}>
            <span className={styles['httpm-crlf-tag']}>③ 空行（\r\n）</span>
            <span className={styles['httpm-crlf-desc']}>头与体的分界，必须有</span>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>④ 请求体</span>
              <span className={styles['httpm-part-hint']}>POST / PUT 携带业务数据</span>
            </div>
            <div className={styles['httpm-body']}>
              {'{"id":1001,"amount":99.00}'}
            </div>
          </div>
        </div>

        {/* 响应报文 */}
        <div className={cx('httpm-card', 'httpm-res')}>
          <div className={styles['httpm-head']}>
            <span className={styles['httpm-badge']}>Response</span>
            <span className={styles['httpm-title']}>响应报文结构</span>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>① 状态行</span>
              <span className={styles['httpm-part-hint']}>版本 · 状态码 · 描述</span>
            </div>
            <div className={styles['httpm-line']}>
              <span className={styles['httpm-tok-muted']}>HTTP/1.1</span>
              <span className={cx('httpm-tok', 'httpm-tok-accent')}>200</span>
              <span className={styles['httpm-tok']}>OK</span>
            </div>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>② 响应头</span>
              <span className={styles['httpm-part-hint']}>控制缓存、类型、Cookie</span>
            </div>
            <div className={styles['httpm-kv-list']}>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Content-Type:</span>
                <span className={styles['httpm-v']}>application/json</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Content-Length:</span>
                <span className={styles['httpm-v']}>88</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Set-Cookie:</span>
                <span className={styles['httpm-v']}>sessionId=abc123; HttpOnly</span>
              </div>
              <div className={styles['httpm-kv']}>
                <span className={styles['httpm-k']}>Cache-Control:</span>
                <span className={styles['httpm-v']}>max-age=3600</span>
              </div>
            </div>
          </div>

          <div className={styles['httpm-crlf']}>
            <span className={styles['httpm-crlf-tag']}>③ 空行（\r\n）</span>
            <span className={styles['httpm-crlf-desc']}>头与体的分界，必须有</span>
          </div>

          <div className={styles['httpm-part']}>
            <div className={styles['httpm-part-label']}>
              <span>④ 响应体</span>
              <span className={styles['httpm-part-hint']}>服务端返回的资源数据</span>
            </div>
            <div className={styles['httpm-body']}>
              {'{"code":0,"data":{...}}'}
            </div>
          </div>
        </div>
      </div>

      <div className={styles['httpm-summary']}>
        一句话记住：请求与响应都是<strong>起始行 + 头部 + 空行 + 实体</strong>四段式，解析器靠<strong>空行</strong>区分头和体，靠 <code>Content-Length</code> 或分块传输判断体何时结束。
      </div>

      {caption && <div className={styles['httpm-caption']}>{caption}</div>}
    </div>
  );
};

HttpMessageFigure.propTypes = {
  caption: PropTypes.string,
};

export default HttpMessageFigure;
