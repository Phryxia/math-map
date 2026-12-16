# BCH 부호

# 개요

**BCH 부호(Bose–Chaudhuri–Hocquenghem code)** 는 전송 중 뒤집힌 비트를 미리 정한 개수까지 찾아 고칠 수 있도록 데이터에 검사 비트를 덧붙이는 부호다. 길이 $15$ 인 이진 BCH 부호 하나는 데이터 $7$ 비트에 검사 비트 $8$ 개를 더해, $15$ 비트 가운데 어느 두 비트가 뒤집혀도 원래 데이터를 되찾는다. BCH 부호는 부호어를 다항식으로 보고 원소가 $16$ 개인 체에서 정한 연속한 근들을 갖도록 요구해, 고칠 수 있는 오류의 개수를 근의 개수로 보장한다.

# 직관

$\mathbb F_{16}$ 위의 길이 $15$ [Reed–Solomon 부호](reed-solomon-codes.md)에서 $c(\alpha)=c(\alpha^2)=c(\alpha^3)=c(\alpha^4)=0$ 인 부호어는 오류 $2$ 개를 고친다. 여기서 $\alpha$ 는 $\mathbb F_{16}^\times$ 의 생성원이다. 이진 비트로 보내려면 성분이 $0$ 과 $1$ 뿐인 부호어만 쓴다.

계수가 $a^2=a$ 를 만족하고 표수 $2$ 에서 $(u+v)^2=u^2+v^2$ 이므로, 성분이 $\mathbb F_2$ 에 있으면 $c(x)^2=c(x^2)$ 이다. 그래서 $c(\alpha)=0$ 이면 $c(\alpha^2)=c(\alpha)^2=0$ 이고 $c(\alpha^4)=0$ 도 따라온다. 네 조건 가운데 실제로 요구할 것은 $c(\alpha)=0$ 과 $c(\alpha^3)=0$ 둘뿐이다.

$\alpha$ 의 $\mathbb F_2$ 위 [최소다항식](minimal-polynomial.md)은 $x^4+x+1$ 이다. $\alpha^3$ 의 최소다항식은 차수 $4$ 이하의 단항식을 모두 더한 다항식 $(x^5-1)/(x-1)$ 이다. 이 둘의 곱 $g(x)$ 는 차수가 $8$ 이다. $g$ 의 배수인 차수 $14$ 이하의 이진 다항식 전체가 부호이고, 매개변수는 $[15,7,5]$ 다. 근 넷 가운데 둘만 조건으로 남아 패리티 비트가 $16$ 이 아니라 $8$ 개다.

# 정의

$\gcd(n,q)=1$ 이고 $m$ 은 $q^m\equiv 1\pmod n$ 인 가장 작은 정수다. $\beta\in\mathbb F_{q^m}$ 은 위수 $n$ 인 원소다. $\mathbb F_q$ 위의 길이 $n$ 단어는 $c_ix^i$ 를 $i=0$ 부터 $n-1$ 까지 더한 다항식 $c(x)$ 로 쓴다. $c(x)$ 와 $xc(x)\bmod(x^n-1)$ 이 함께 부호어인 선형부호를 **순환 부호(cyclic code)** 라 한다.

$\beta^j$ 의 $\mathbb F_q$ 위 최소다항식을 $M_j(x)$ 로 쓴다. 설계 거리 $\delta\ge 2$ 의 BCH 부호는 다음 생성 다항식의 배수 전체다.

$$
g(x)=\mathrm{lcm}\bigl(M_b(x),M_{b+1}(x),\dots,M_{b+\delta-2}(x)\bigr)
$$

$\delta$ 를 **설계 거리(designed distance)** 라 한다[^1][^2]. 곧 BCH 부호는 $c(\beta^j)=0$ ($j=b,\dots,b+\delta-2$) 인 $c\in\mathbb F_q\lbrack x\rbrack/(x^n-1)$ 전체다. $b=1$ 이면 좁은 의미(narrow-sense) BCH 부호, $n=q^m-1$ 이면 원시(primitive) BCH 부호라 한다. 직관 절의 $\lbrack 15,7,5\rbrack$ 부호는 $q=2$, $n=15$, $b=1$, $\delta=5$ 인 좁은 의미 원시 BCH 부호이고, $g=M_1M_3$ 이다.

# 성질

## 생성 다항식의 근

$M_j$ 의 근은 [유한체](finite-fields.md)의 Frobenius 사상(Frobenius map)이 만드는 켤레 $\beta^j,\beta^{jq},\beta^{jq^2},\dots$ 이다. 집합 $\lbrace b,\dots,b+\delta-2\rbrace$ 를 $q$ 배 곱셈으로 닫은 지수 집합을 $Z$ 라 하자. 그러면 $g$ 는 $j\in Z$ 인 $x-\beta^j$ 들을 모두 곱한 다항식과 같다.

## BCH 한계

설계 거리 $\delta$ 의 BCH 부호의 최소거리는 $\delta$ 이상이다.

증명은 무게 $w\le\delta-1$ 인 부호어 $c$ 가 번호 $i_1,\dots,i_w$ 의 성분에서만 $0$ 이 아니라고 두는 데서 시작한다. $c(\beta^j)=0$ 을 $j=b,\dots,b+w-1$ 에서 쓰면 미지수 $c_{i_1},\dots,c_{i_w}$ 에 대한 $w$ 개의 식이 나온다. 그 계수 [행렬](matrices.md)은 열을 $\beta^{bi_\ell}$ 로 나누면 서로 다른 $\beta^{i_\ell}$ 의 [Vandermonde 행렬](vandermonde-matrices.md)이다. 그러면 [행렬식](determinants.md)이 $0$ 이 아니므로 $c=0$ 이다.

## 차원

$Z$ 의 원소마다 $M_j$ 의 차수는 $m$ 이하이므로 차원은 $n-\vert Z\vert\ge n-m(\delta-1)$ 이다. 이진 좁은 의미 부호에서는 짝수 지수 $2j$ 가 $j$ 의 켤레이므로 $\delta=2t+1$ 일 때 홀수 지수 $1,3,\dots,2t-1$ 의 최소다항식만 남고, 차원이 $n-mt$ 이상이다.

## Reed–Solomon 부호와 맺는 관계

$n=q^m-1$ 이면 $\mathbb F_{q^m}$ 위에서 $c(\beta^j)=0$ ($j=b,\dots,b+\delta-2$) 인 부호는 매개변수 $[n,n-\delta+1,\delta]$ 의 Reed–Solomon 부호다. BCH 부호는 이 부호와 $\mathbb F_q^n$ 의 교집합이다. 이런 부호를 부분체 부분부호(subfield subcode)라 한다. 최소거리가 $\delta$ 이상인 것은 Reed–Solomon 부호에서 물려받고, 차원은 $n-\delta+1$ 에서 $n-\vert Z\vert$ 로 줄어든다.

## 복호

신드롬 $S_j=r(\beta^j)\in\mathbb F_{q^m}$ ($j=b,\dots,b+\delta-2$) 을 계산하고, Reed–Solomon 부호와 같이 [Berlekamp–Massey 알고리즘](berlekamp-massey.md)으로 오류 위치 다항식을 구해 근을 찾는다. 이진 부호에서는 오류 값이 모두 $1$ 이므로 오류 값을 구하는 단계가 없고, $S_{2j}=S_j^2$ 이므로 홀수 지수의 신드롬만 계산한다.

# 활용

- **[Hamming 부호](hamming-codes.md).** 이진 원시 좁은 의미 BCH 부호에서 $\delta=3$ 이면 $g=M_1$ 이고, 길이 $2^m-1$ 의 Hamming 부호 $[2^m-1,2^m-1-m,3]$ 이 나온다. [오류정정부호](error-correcting-codes.md)의 Hamming 부호는 BCH 부호의 특수 사례다.
- **플래시 메모리.** NAND(not-AND) 플래시의 페이지마다 이진 BCH 부호의 패리티를 덧붙여 읽기 오류 수십 비트를 고친다. 오류가 고르게 흩어진 비트 오류여서 기호 단위의 Reed–Solomon 부호보다 비트 단위의 BCH 부호가 맞는다.
- **위성 방송.** 디지털 위성 방송 표준 DVB-S2(Digital Video Broadcasting – Satellite – Second Generation)는 안쪽에 저밀도 패리티 검사 부호를 두고 바깥쪽에 BCH 부호를 두어, 안쪽 복호가 남긴 소수의 비트 오류를 바깥쪽이 고친다.

[^1]: A. Hocquenghem, "Codes correcteurs d'erreurs", *Chiffres* 2 (1959), 147–156. R. C. Bose, D. K. Ray-Chaudhuri, "On a class of error correcting binary group codes", *Information and Control* 3 (1960), 68–79.
[^2]: F. J. MacWilliams, N. J. A. Sloane, *The Theory of Error-Correcting Codes*, North-Holland, 1977.

# 연관 문서

## 선수지식

- [Reed–Solomon 부호](reed-solomon-codes.md)
- [Vandermonde 행렬](vandermonde-matrices.md)

## 더 알아보기

아직 연결한 문서가 없다.

#information_theory #field_theory #algorithms
