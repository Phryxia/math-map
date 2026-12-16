# Reed–Solomon 부호

# 개요

**Reed–Solomon 부호(Reed–Solomon code)** 는 메시지를 다항식의 계수로 보고 그 다항식을 여러 점에서 평가한 값을 보내는 오류 정정 부호다. 원소가 $7$ 개인 [유한체](finite-fields.md)에서 메시지 $(3,2)$ 를 일차식 $f(x)=3+2x$ 로 보고 $x=1,\dots,6$ 에서 평가한 $(5,0,2,4,6,1)$ 을 보냈는데, 세 번째 값이 $5$ 로 바뀌어 도착했다. 일차식은 두 점으로 정해지므로 여섯 값 가운데 다섯 값을 지나는 일차식은 $f$ 하나뿐이고, Reed–Solomon 부호는 이런 다항식 보간으로 길이 $n$, 차수 $k$ 미만에서 $\lfloor(n-k)/2\rfloor$ 개까지의 오류를 고친다.

# 직관

원소가 $7$ 개인 유한체 $\mathbb F_7$ 위에서 수 두 개로 된 메시지를 보내고, 도중에 값 하나가 바뀌어도 메시지를 되찾으려 한다. 메시지 $(3,2)$ 를 일차식 $f(x)=3+2x$ 로 보고 $x=1,\dots,6$ 에서 평가하면 부호어 $(5,0,2,4,6,1)$ 이 나온다. 세 번째 값이 $2$ 에서 $5$ 로 바뀌어 $(5,0,5,4,6,1)$ 을 받았다고 하자.

오류의 위치를 알면 그 값을 버리고 남은 다섯 점 가운데 두 점으로 직선을 정하면 된다. 위치를 모르므로, 오류 위치에서 $0$ 이 되는 일차식 $E(x)=x+e_0$ 을 미지수로 둔다. 오류 위치에서는 $E(i)=0$ 이라 양변이 $0$ 이고 나머지 위치에서는 $y_i=f(i)$ 이므로, 모든 $i$ 에서 $y_iE(i)=f(i)E(i)$ 가 성립한다.

$Q=fE$ 는 차수 $2$ 이하의 다항식 $q_0+q_1x+q_2x^2$ 이다. 미지수 $e_0,q_0,q_1,q_2$ 넷에 대해 식 $y_i(i+e_0)=Q(i)$ 가 여섯 개 있고, 모두 일차식이다. 풀면 $E(x)=x+4=x-3$, $Q(x)=2x^2+4x+5$ 가 나오고, $Q/E=3+2x$ 로 메시지가 복원된다. $E$ 의 근 $3$ 이 오류의 위치다.

# 정의

## 평가 부호

$\alpha_1,\dots,\alpha_n\in\mathbb F_q$ 는 서로 다른 원소이고 $k\le n\le q$ 다. 다음 집합을 Reed–Solomon 부호라 한다.

$$
\mathrm{RS_k}=\bigl\lbrace(f(\alpha_1),\dots,f(\alpha_n)) : f\in\mathbb F_q\lbrack x\rbrack,\thinspace\deg f\lt k\bigr\rbrace
$$

평가는 [선형사상](linear-maps.md)이므로 이 부호는 [오류정정부호](error-correcting-codes.md) 가운데 선형부호다. 직관 절의 부호는 $q=7$, $k=2$, $n=6$, $\alpha_i=i$ 인 경우이고, $f(x)=3+2x$ 의 부호어 $(5,0,2,4,6,1)$ 이 $\mathrm{RS_2}$ 에 속한다.

## 신드롬과 오류 위치 다항식

이 절부터는 $\alpha$ 를 $\mathbb F_q^\times$ 의 생성원으로 두고 $n=q-1$, $\alpha_i=\alpha^{i-1}$ 로 잡는다. 길이 $n$ 의 단어 $(r_0,\dots,r_{n-1})$ 은 $r_ix^i$ 들을 모두 더한 다항식 $r(x)$ 로 쓴다. 받은 단어를 $r=c+e$ 로 쓰고 오류가 번호 $i_1,\dots,i_\nu$ 의 성분에 있다고 하자. $X_\ell=\alpha^{i_\ell}$ 을 오류 위치, $Y_\ell=e_{i_\ell}$ 을 오류 값이라 한다. 다음 값을 **신드롬(syndrome)** 이라 한다.

$$
S_j=r(\alpha^j)=e(\alpha^j)=\sum Y_\ell X_\ell^j
$$

합은 $\ell=1$ 부터 $\nu$ 까지 걸치고, $j$ 는 $1$ 부터 $2t$ 까지다. **오류 위치 다항식(error locator polynomial)** 은 다음 다항식이다.

$$
\Lambda(x)=\prod(1-X_\ell x)=1+\Lambda_1x+\dots+\Lambda_\nu x^\nu
$$

곱은 $\ell=1$ 부터 $\nu$ 까지 걸친다. 직관 절의 예를 $\mathbb F_7$ 의 생성원 $\alpha=3$ 의 거듭제곱 순서로 다시 적는다. 점 $\alpha^0,\dots,\alpha^5$ 는 $1,3,2,6,4,5$ 이고 부호어는 $c=(5,2,0,1,4,6)$ 이다. 점 $3=\alpha^1$ 의 값이 $2$ 에서 $5$ 로 바뀌었으므로 $\nu=1$, $X_1=3$, $Y_1=3$ 이다. 신드롬은 $S_j=3\cdot3^j$ 로 $S_1,\dots,S_4=2,6,4,5$ 이고, $\Lambda(x)=1-3x=1+4x$ 다.

## 복호

1. 신드롬 $S_1,\dots,S_{2t}$ 를 계산한다. 모두 $0$ 이면 $r$ 이 부호어다.
2. [Berlekamp–Massey 알고리즘](berlekamp-massey.md)으로 $S_1,\dots,S_{2t}$ 의 연결 다항식을 구한다. 이것이 $\Lambda$ 다.
3. $i=0,\dots,n-1$ 에서 $\Lambda(\alpha^{-i})=0$ 인지 보아 오류 위치를 찾는다. 이 전수 검사를 Chien 탐색(Chien search)이라 한다.
4. $S_jx^{j-1}$ 을 $j=1$ 부터 $2t$ 까지 더한 다항식을 $S(x)$ 로, $S(x)\Lambda(x)$ 를 $x^{2t}$ 로 나눈 나머지를 $\Omega(x)$ 로 둔다. 그러면 Forney 공식(Forney's formula) $Y_\ell=-\Omega(X_\ell^{-1})/\Lambda'(X_\ell^{-1})$ 로 오류 값을 구한다.

```javascript
// syndromes, berlekampMassey, chienSearch, forney 는 위 네 단계다. 모든 연산은 GF(q) 에서 한다.
function decodeRS(r, n, k, field) {
  const t = Math.floor((n - k) / 2);
  const S = syndromes(r, 2 * t, field);           // S[0..2t-1] = r(alpha^1..alpha^2t)
  if (S.every((s) => field.isZero(s))) return r;
  const { C: Lambda, L } = berlekampMassey(S, field);
  if (L > t) return null;                         // 정정 능력을 넘었다
  const X = chienSearch(Lambda, n, field);        // 오류 위치
  if (X.length !== L) return null;
  const Y = forney(S, Lambda, X, 2 * t, field);   // 오류 값
  const c = r.slice();
  X.forEach((pos, l) => { c[pos] = field.sub(c[pos], Y[l]); });
  return c;
}
```

# 성질

## 최소거리

$0$ 이 아닌 $f$ 는 근이 $k-1$ 개 이하이므로 부호어의 무게가 $n-k+1$ 이상이고, 매개변수는 $\lbrack n,k,n-k+1\rbrack_q$ 다. 그러므로 정정 능력은 $t=\lfloor(n-k)/2\rfloor$ 이다. 직관 절의 부호는 $\lbrack 6,2,5\rbrack_7$ 이고 $t=2$ 다. 최소거리 $n-k+1$ 은 Singleton 한계(Singleton bound) $d\le n-k+1$ 의 등호다[^1].

## 순환 부호로 나타내기

$\alpha$ 를 $\mathbb F_q^\times$ 의 생성원, $n=q-1$, $\alpha_i=\alpha^{i-1}$ 로 잡는다. 부호어 $c=(c_0,\dots,c_{n-1})$ 을 $c_ix^i$ 들을 모두 더한 다항식 $c(x)$ 로 쓰면 다음 등식이 성립한다.

$$
c(\alpha^j)=\sum f(\alpha^i)\alpha^{ij}=\sum f_m\sum\alpha^{i(m+j)}
$$

$i$ 에 대한 두 합은 $i=0$ 부터 $n-1$ 까지, $m$ 에 대한 합은 $m=0$ 부터 $k-1$ 까지 걸친다. 안쪽 합은 $m+j\equiv 0\pmod n$ 일 때만 $0$ 이 아니고, $1\le j\le n-k$ 이면 그런 $m$ 은 $k$ 이상이다. 그러므로 $j=1,\dots,n-k$ 에서 $c(\alpha^j)=0$ 이고, 부호는 $x-\alpha^j$ 들을 $j=1$ 부터 $n-k$ 까지 곱한 $g(x)$ 의 배수 전체다.

## 신드롬의 점화식

$\nu\lt j\le 2t$ 이면 다음 등식이 성립한다.

$$
S_j+\Lambda_1S_{j-1}+\dots+\Lambda_\nu S_{j-\nu}=0
$$

증명은 $\Lambda(X_\ell^{-1})=0$ 에서 시작한다. $\Lambda_0=1$ 로 두면 이 식은 $\Lambda_iX_\ell^{-i}$ 를 $i=0$ 부터 $\nu$ 까지 더한 값이 $0$ 이라는 뜻이다. 그러면 양변에 $Y_\ell X_\ell^j$ 를 곱해 $\ell$ 에 대해 더하면, $\Lambda_iS_{j-i}$ 를 $i=0$ 부터 $\nu$ 까지 더한 값이 $0$ 이 된다.

정의 절의 예에서 $S_2+4S_1=6+8\equiv 0$ 이다. $\nu\le t$ 이면 신드롬 $2t$ 개의 선형 복잡도는 $\nu$ 이고, Berlekamp–Massey 알고리즘의 처음 $2L$ 항 유일성으로 2 단계가 내놓는 연결 다항식이 $\Lambda$ 와 같다.

## 핵심 방정식

$S(x)$ 를 각 오류의 $Y_\ell X_\ell/(1-X_\ell x)$ 를 모두 더한 급수의 $x^{2t}$ 미만 부분으로 보면, $\Omega$ 는 다음 다항식이다.

$$
\Omega(x)=\sum Y_\ell X_\ell\prod(1-X_mx)
$$

합은 $\ell=1$ 부터 $\nu$ 까지, 곱은 $m\ne\ell$ 인 $m$ 에 걸친다. 그래서 $\deg\Omega\lt\nu$ 다. $\Omega\equiv S\Lambda\pmod{x^{2t}}$ 를 **핵심 방정식(key equation)** 이라 한다. $x=X_\ell^{-1}$ 을 넣으면 $\Omega$ 의 합에서 한 항만 남는다. 또 $\Lambda'(X_\ell^{-1})$ 은 $-X_\ell$ 에 $m\ne\ell$ 인 $1-X_m/X_\ell$ 들을 곱한 값이므로 Forney 공식이 나온다. 핵심 방정식은 $x^{2t}$ 와 $S$ 에 확장된 [유클리드 알고리즘](euclidean-algorithm.md)을 적용해 나머지의 차수가 $t$ 아래로 처음 내려가는 단계에서도 풀린다.

## Berlekamp–Welch 복호

직관 절의 방법을 일반화한 것이 Berlekamp–Welch 알고리즘(Berlekamp–Welch algorithm)이다. $e\le t$ 개의 오류가 있을 때, 일계수 $\deg E=e$ 와 $\deg Q\lt k+e$ 인 다항식으로 $y_iE(\alpha_i)=Q(\alpha_i)$ ($i=1,\dots,n$) 을 푸는 일차연립방정식은 해가 있고, 어느 해에서나 $Q/E=f$ 다[^2].

증명은 오류 위치에서 $0$ 이 되는 $E$ 와 $Q=fE$ 가 해라는 데서 시작한다. 그러면 두 해 $(E_1,Q_1)$, $(E_2,Q_2)$ 에서 $Q_1E_2-Q_2E_1$ 은 차수가 $k+2e-1\le n-1$ 이하이고 $n$ 개의 점 모두에서 $0$ 이므로 영다항식이다.

## 오류와 소실

위치를 아는 소실(erasure) $s$ 개와 위치를 모르는 오류 $e$ 개는 $2e+s\le n-k$ 이면 함께 고쳐진다. 소실된 성분을 빼고 남은 $n-s$ 개 성분이 매개변수 $[n-s,k,n-s-k+1]$ 의 Reed–Solomon 부호를 이루므로 그 부호로 오류 $e$ 개를 고친다. 소실만 있으면 남은 성분 $k$ 개에서 [다항식 보간](polynomial-interpolation.md)으로 $f$ 를 얻는다.

## 목록 복호

$t$ 보다 많은 오류가 있으면 가까운 부호어가 여럿일 수 있다. 받은 단어에서 거리 $\tau$ 안의 부호어를 모두 내놓는 것을 목록 복호(list decoding)라 한다. Guruswami–Sudan 알고리즘(Guruswami–Sudan algorithm)은 이변수 다항식 $Q(x,y)$ 가 점 $(\alpha_i,y_i)$ 에서 높은 중복도로 $0$ 이 되게 보간하고 $y-f(x)$ 꼴 인수를 찾아, $\tau\lt n-\sqrt{nk}$ 인 범위의 부호어를 다항식 시간에 모두 구한다[^3].

# 활용

- **저장 매체와 QR 코드.** QR 코드는 $\mathbb F_{256}$ 위의 Reed–Solomon 부호를 써서 그림의 일부가 가려지거나 찢겨도 읽힌다. CD 는 두 Reed–Solomon 부호를 교차로 끼워 넣어, 긁힘으로 연달아 생긴 오류를 한 부호의 소실들로 흩는다.
- **우주 통신.** 우주 자료 시스템 자문 위원회(Consultative Committee for Space Data Systems, CCSDS)의 표준 부호는 $\mathbb F_{256}$ 위의 $\lbrack 255,223,33\rbrack$ 부호로 기호 $16$ 개의 오류를 고친다.
- **비밀 분산과 분산 저장.** Shamir 의 [비밀 분산](secret-sharing.md)에서 조각 $n$ 개는 Reed–Solomon 부호어이므로, 거짓 조각이 섞여도 이 부호의 복호로 비밀을 복원한다. 데이터를 $n$ 조각으로 나누어 아무 $k$ 조각에서나 복원하는 분산 저장도 소실 복호다.

[^1]: I. S. Reed, G. Solomon, "Polynomial codes over certain finite fields", *Journal of the Society for Industrial and Applied Mathematics* 8 (1960), 300–304.
[^2]: L. R. Welch, E. R. Berlekamp, "Error correction for algebraic block codes", US Patent 4,633,470 (1986). 교과서의 서술은 V. Guruswami, A. Rudra, M. Sudan, *Essential Coding Theory* 에 있다.
[^3]: V. Guruswami, M. Sudan, "Improved decoding of Reed–Solomon and algebraic-geometry codes", *IEEE Transactions on Information Theory* 45 (1999), 1757–1767.

# 연관 문서

## 선수지식

- [오류정정부호](error-correcting-codes.md)
- [Berlekamp–Massey 알고리즘](berlekamp-massey.md)

## 더 알아보기

- [BCH 부호](bch-codes.md)

#information_theory #field_theory #algorithms
