import * as fs from 'fs';
import * as path from 'path';
import * as ftp from 'basic-ftp';

// Cafe24 FTP 설정 (.env.local 파일에서 읽어옴)
const host = process.env.FTP_HOST || '';
const user = process.env.FTP_USER || '';
const password = process.env.FTP_PASSWORD || '';
const remoteDir = process.env.FTP_REMOTE_DIR || '/www'; // 보통 cafe24는 /www 폴더 안에 업로드합니다.

async function deploy() {
  if (!host || !user || !password) {
    console.error('❌ FTP 설정이 누락되었습니다. .env.local 파일을 확인해주세요.');
    console.log('필요 변수: FTP_HOST, FTP_USER, FTP_PASSWORD');
    process.exit(1);
  }

  const client = new ftp.Client();
  client.ftp.verbose = true;

  try {
    const localDir = path.join(process.cwd(), 'out');
    
    if (!fs.existsSync(localDir)) {
      console.error('❌ out 폴더가 없습니다. 먼저 npm run build를 실행해주세요.');
      process.exit(1);
    }

    console.log(`🔌 ${host} 에 접속 중...`);
    await client.access({
      host,
      user,
      password,
      secure: false
    });

    console.log(`📁 원격 디렉토리(${remoteDir})로 이동...`);
    await client.ensureDir(remoteDir);
    await client.cd(remoteDir);

    console.log(`🚀 빌드 파일(out 폴더) 업로드 시작...`);
    await client.uploadFromDir(localDir);

    console.log('✅ FTP 업로드가 성공적으로 완료되었습니다!');
  } catch (err) {
    console.error('❌ 업로드 중 오류 발생:', err);
  } finally {
    client.close();
  }
}

deploy();
