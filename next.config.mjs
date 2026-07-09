/** @type {import('next').NextConfig} */
const nextConfig = {
  // eslint / eslint-config-next를 별도로 설치하지 않았으므로,
  // 프로덕션 빌드 시 린트 단계에서 실패하지 않도록 건너뜁니다.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
