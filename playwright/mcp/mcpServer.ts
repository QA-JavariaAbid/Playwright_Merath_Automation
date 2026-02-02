import net from 'net';
import { spawn } from 'child_process';

interface MCPMessage {
  type: string;
  [key: string]: any;
}

const tools = [
  {
    name: 'runPlaywright',
    description: 'Run a Playwright test by name and return its output',
  },
];

export function startMCPServer(port = 7777) {
  const server = net.createServer((socket) => {
    socket.setEncoding('utf8');

    socket.once('data', (chunk: Buffer) => {
      const hello: MCPMessage = JSON.parse(chunk.toString());
      if (hello.type !== 'hello') {
        socket.end(JSON.stringify({ type: 'error', message: 'expected hello' }) + '\n');
        return;
      }
      socket.write(
        JSON.stringify({ type: 'welcome', protocol: 'mcp/1.0' }) + '\n'
      );

      socket.on('data', (data: Buffer) => {
        try {
          const msg: MCPMessage = JSON.parse(data.toString());
          if (msg.type === 'list_tools') {
            socket.write(
              JSON.stringify({ type: 'tools', tools }) + '\n'
            );
          } else if (msg.type === 'call_tool' && msg.name === 'runPlaywright') {
            const testName = msg.arguments?.test;
            const proc = spawn('npx', ['playwright', 'test', testName]);
            let output = '';
            proc.stdout.on('data', (d) => (output += d.toString()));
            proc.stderr.on('data', (d) => (output += d.toString()));
            proc.on('close', (code) => {
              socket.write(
                JSON.stringify({ type: 'tool_result', exitCode: code, content: output }) + '\n'
              );
            });
          } else {
            socket.write(
              JSON.stringify({ type: 'error', message: 'unknown request' }) + '\n'
            );
          }
        } catch (err: any) {
          socket.write(
            JSON.stringify({ type: 'error', message: err.message }) + '\n'
          );
        }
      });
    });
  });

  server.listen(port, () => {
    console.log(`MCP server listening on port ${port}`);
  });
}

if (require.main === module) {
  startMCPServer();
}

