const JSDOMEnvironment = require('jest-environment-jsdom').default

class CustomJSDOMEnvironment extends JSDOMEnvironment {
  constructor(...args) {
    super(...args)

    this.global.fetch = fetch
    this.global.Headers = Headers
    this.global.Request = Request
    this.global.Response = Response
    this.global.AbortController = AbortController
    this.global.AbortSignal = AbortSignal
    this.global.ReadableStream = ReadableStream
    this.global.WritableStream = WritableStream
    this.global.TransformStream = TransformStream
    this.global.TextEncoder = TextEncoder
    this.global.TextDecoder = TextDecoder
    this.global.BroadcastChannel = BroadcastChannel
    this.global.structuredClone = structuredClone
  }
}

module.exports = CustomJSDOMEnvironment
