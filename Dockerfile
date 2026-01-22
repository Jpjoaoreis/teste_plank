FROM node:22

WORKDIR /app

COPY package.json ./
COPY package-lock.json ./
COPY turbo.json ./
COPY apps/mf-launches/package.json ./apps/mf-launches/
COPY apps/ms-launches/package.json ./apps/ms-launches/
COPY packages/eslint-config-custom/package.json ./packages/eslint-config-custom/
COPY packages/tsconfig/package.json ./packages/tsconfig/
COPY packages/ui/package.json ./packages/ui/

# Copy source code

RUN npm install

COPY . .
EXPOSE 3004 5173

CMD ["npm", "run", "dev"]

