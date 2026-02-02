import net from 'net';

interface MCPMessage {
  type: string;
  [key: string]: any;
}

export class MCPClient {
  private socket!: net.Socket;

  constructor(private port = 7777, private host = '127.0.0.1') {}

  async connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.socket = net.createConnection({ port: this.port, host: this.host }, () => {
        this.socket.setEncoding('utf8');
        this.socket.write(
          JSON.stringify({ type: 'hello', protocol: 'mcp/1.0' }) + '\n'
        );
        this.socket.once('data', (data: Buffer) => {
          const msg: MCPMessage = JSON.parse(data.toString());
          if (msg.type === 'welcome') {
            resolve();
          } else {
            reject(new Error('unexpected welcome'));
          }
        });
      });
      this.socket.on('error', reject);
    });
  }

  private send<T = any>(msg: MCPMessage): Promise<T> {
    return new Promise((resolve) => {
      const handler = (chunk: Buffer) => {
        this.socket.removeListener('data', handler);
        resolve(JSON.parse(chunk.toString()));
      };
      this.socket.on('data', handler);
      this.socket.write(JSON.stringify(msg) + '\n');
    });
  }

  listTools() {
    return this.send<{ type: 'tools'; tools: any[] }>({ type: 'list_tools' });
  }

  callTool(name: string, args: Record<string, any>) {
    return this.send<{ type: string; [key: string]: any }>({
      type: 'call_tool',
      name,
      arguments: args,
    });
  }

  close() {
    this.socket.end();
  }
}

if (require.main === module) {
  (async () => {
    const client = new MCPClient();
    await client.connect();
    console.log(await client.listTools());
    console.log(await client.callTool('runPlaywright', { test: 'example.spec.ts' }));
    client.close();
  })();
}

