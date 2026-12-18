# 군환

# 개요

**군환(group ring)** 은 군의 원소들에 계수를 곱해 더한 식을 원소로 삼고, 곱셈은 군의 곱셈을 분배법칙으로 넓힌 환이다. 원 위에 놓인 세 수를 한 칸 돌리는 조작을 $g$ 라 하면, 양옆 두 값의 평균을 내는 조작은 $(g+g^2)/2$ 이다. 이 조작을 열 번 되풀이한 결과를 알고 싶을 때 $3\times 3$ 행렬을 열 번 곱하지 않아도 된다.

$g^3=1$ 만 써서 $g$ 의 식을 전개하면 되고, 그 계산이 일어나는 곳이 군환이다. 군의 표현은 군환 위의 가군과 같아서, 표현을 분해하는 문제가 이 환을 더 작은 환들의 곱으로 쪼개는 문제가 된다.

# 직관

원 위의 세 위치에 수 $x_0,x_1,x_2$ 가 놓여 있다. $g$ 는 값들을 한 칸씩 돌리는 조작이고, $g^2$ 는 두 칸, $g^3=1$ 은 제자리다. 각 위치의 값을 양옆 두 값의 평균으로 바꾸는 조작은 $s=(g+g^2)/2$ 다.

$s$ 를 두 번 하면 $g$ 의 식을 전개하고 $g^3=1$, $g^4=g$ 로 줄인다.

$$
s^2=\frac{g^2+2g^3+g^4}{4}=\frac{1}{2}+\frac{g+g^2}{4}
$$

세 값의 평균을 각 위치에 놓는 조작 $e=(1+g+g^2)/3$ 을 쓰면 계산이 더 짧아진다. $ge=e$ 이므로 $e^2=e$ 이고, $s=(3e-1)/2$ 이다. $e$ 와 $1-e$ 를 곱하면 $0$ 이므로 $s$ 는 $e$ 쪽에서는 $1$ 을, $1-e$ 쪽에서는 $-1/2$ 을 곱하는 조작이다.

$$
s^n=e+\Big(-\frac{1}{2}\Big)^n(1-e)
$$

$n$ 이 커지면 $s^n$ 은 $e$ 로 다가가므로, 평균을 되풀이하면 세 값이 모두 처음 세 값의 평균으로 모인다. 이 계산에 쓴 것은 $g$ 의 식의 덧셈, 곱셈과 $g^3=1$ 뿐이다.

# 정의

## 군환

$G$ 가 [군](groups.md)이고 $R$ 이 [환](rings.md)일 때, $G$ 의 각 원소 $g$ 에 계수 $a_g\in R$ 를 곱해 더한 형식적 합들의 집합을 $R\lbrack G\rbrack$ 로 쓴다. 계수는 유한 개를 빼고 $0$ 이다. 덧셈은 계수별로 하고, 곱셈은 다음 두 식으로 정한다.

$$
\begin{gathered}
\Big(\sum a_gg\Big)\Big(\sum b_hh\Big)=\sum c_xx\cr
c_x=\sum a_gb_h
\end{gathered}
$$

첫 식의 세 합은 $G$ 의 모든 원소에 걸치고, 둘째 식의 합은 $gh=x$ 인 쌍 $(g,h)$ 에 걸친다. $R\lbrack G\rbrack$ 을 $G$ 의 $R$ 위 **군환** 이라 한다. $R$ 이 체이면 **군대수(group algebra)** 라고도 한다. 직관 절의 $s$ 와 $e$ 는 $\mathbb Q\lbrack\mathbb Z/3\rbrack$ 의 원소다.

$x$ 의 계수 $c_x$ 는 $G$ 위의 두 함수 $a$, $b$ 의 **합성곱(convolution)** 이다.

## 예

- 위수 $n$ 인 순환군 $\langle g\rangle$ 의 군환은 $g$ 를 변수로 보면 $R\lbrack x\rbrack/(x^n-1)$ 이다. 직관 절의 계산이 $x^3=1$ 로 다항식을 줄인 것이다.
- 무한 순환군 $\mathbb Z$ 의 군환은 [Laurent 다항식](laurent-polynomials.md)의 환 $R\lbrack x,x^{-1}\rbrack$ 이다.

## 첨가 사상

원소를 계수의 합으로 보내는 환 준동형 $\varepsilon:R\lbrack G\rbrack\to R$ 을 **첨가 사상(augmentation map)** 이라 하고, 그 핵 $I_G$ 를 **첨가 아이디얼(augmentation ideal)** 이라 한다. $\varepsilon(s)=1$ 이고 $\varepsilon(1-e)=0$ 이다.

# 성질

## 가군과 표현

체 $k$ 위에서 $G$ 의 [표현](group-representations.md) $\rho:G\to\mathrm{GL}(V)$ 을 주는 것과 $V$ 를 $k\lbrack G\rbrack$ 가군으로 만드는 것은 같다. 군환 원소의 각 항 $a_gg$ 를 $a_g\rho(g)$ 로 바꿔 더한 선형사상으로 $V$ 에 작용하게 두면 된다. 직관 절의 세 수 $(x_0,x_1,x_2)$ 는 $g$ 가 위치를 돌리는 $\mathbb Q\lbrack\mathbb Z/3\rbrack$ 가군이다.

## 중심

$G$ 가 유한군이면 $R\lbrack G\rbrack$ 의 중심은 [켤레류](conjugacy-classes.md) $C$ 마다 $C$ 의 원소를 모두 더한 류합을 모은 것을 기저로 갖는다.

계수가 $a_g$ 인 원소 $z$ 가 중심에 있으면 $hzh^{-1}=z$ 이고, 이 식의 계수를 비교하면 $a_{hgh^{-1}}=a_g$ 다. 계수가 켤레류 위에서 상수이므로 $z$ 는 류합들의 일차결합이다. 거꾸로 류합은 켤레를 취해도 같은 원소들의 합이므로 중심에 있다.

## 평균 멱등원

$G$ 가 유한군이고 $\lvert G\rvert$ 가 $k$ 에서 가역이면 다음 원소는 $ge=e$, $e^2=e$ 를 만족한다.

$$
e=\frac{1}{\lvert G\rvert}\sum g
$$

합은 $G$ 의 모든 원소 $g$ 에 걸친다. $e$ 는 중심에 있고 $k\lbrack G\rbrack=k\lbrack G\rbrack e\times k\lbrack G\rbrack(1-e)$ 로 나뉜다. 앞의 성분은 $k$ 이고, 모든 원소가 자명하게 작용하는 표현에 대응한다. 직관 절의 $e$ 가 $G=\mathbb Z/3$ 인 경우다.

## Wedderburn 분해

$G$ 가 유한군이면 복소 군대수는 다음 꼴의 행렬환 곱으로 분해된다.

$$
\mathbb C\lbrack G\rbrack\cong M_{d_1}(\mathbb C)\times\cdots\times M_{d_r}(\mathbb C)
$$

$r$ 은 켤레류의 개수, $d_i$ 는 기약표현의 차원이다. 차원을 세면 $d_1^2+\cdots+d_r^2=\lvert G\rvert$ 이고, 중심의 차원을 세면 $r$ 이 켤레류의 개수다. 증명은 Maschke 정리로 $\mathbb C\lbrack G\rbrack$ 가 기약표현의 직합이 된다는 것에서 시작해, 각 기약표현 위의 자기준동형환이 $\mathbb C$ 라는 Schur 보조정리(Schur's lemma)로 행렬환을 얻는다. 이 분해는 [반단순환](semisimple-rings.md)의 Wedderburn–Artin 정리에서 나눗셈환이 모두 $\mathbb C$ 인 경우다.

$\mathbb C\lbrack\mathbb Z/3\rbrack$ 에서는 $\omega=e^{2\pi i/3}$ 와 $j=0,1,2$ 로 만든 다음 세 원소가 서로 곱해 $0$ 이 되는 멱등원이다.

$$
e_j=\frac{1+\omega^{-j}g+\omega^{-2j}g^2}{3}
$$

$ge_j=\omega^je_j$ 이므로 $\mathbb C\lbrack\mathbb Z/3\rbrack\cong\mathbb C^3$ 이다. $e_0$ 은 직관 절의 $e$ 이고, 이 분해가 길이 $3$ 의 [이산 Fourier 변환](fourier.md)이다. 대칭군 $S_3$ 에서는 $1+1+4=6$ 이 되어 $\mathbb C\lbrack S_3\rbrack\cong\mathbb C\times\mathbb C\times M_2(\mathbb C)$ 다.

## 첨가 아이디얼과 아벨화

$I_G$ 는 $g-1$ $(g\in G)$ 들로 생성되고, 정수 계수에서는 다음 동형이 성립한다.

$$
I_G/I_G^2\cong G/\lbrack G,G\rbrack
$$

$gh-1=(g-1)+(h-1)+(g-1)(h-1)$ 의 마지막 항이 $I_G^2$ 에 들므로, $g$ 를 $g-1$ 의 류로 보내는 사상은 준동형이다. 이 사상의 역은 $g-1$ 을 $g$ 의 류로 보내는 사상이다.

## 영인자

$g$ 의 위수가 $n\gt 1$ 로 유한하면 $R\lbrack G\rbrack$ 에 영인자가 있다.

$$
(1-g)(1+g+\cdots+g^{n-1})=1-g^n=0
$$

직관 절의 $e(1-e)=0$ 도 같은 꼴이다. 꼬임이 없는 군에 대해 $k\lbrack G\rbrack$ 에 영인자가 없다는 진술이 [Kaplansky 추측](kaplansky-conjectures.md) 가운데 영인자 추측(Kaplansky zero divisor conjecture)이다.

# 활용

- 표현론. [군의 표현](group-representations.md)의 Maschke 정리와 지표의 직교관계는 $\mathbb C\lbrack G\rbrack$ 의 Wedderburn 분해로 다시 적힌다.
- 군 코호몰로지. [군 코호몰로지](group-cohomology.md)는 $\mathbb Z\lbrack G\rbrack$ 가군의 유도 함자이고, 첨가 사상 $\mathbb Z\lbrack G\rbrack\to\mathbb Z$ 에서 분해를 시작한다.
- 원분체의 산술. [Stickelberger 원소](stickelberger.md)는 원분체의 Galois 군의 유리수 계수 군환의 원소이고, 이 원소로 만든 Stickelberger 아이디얼이 원분체의 아이디얼 류군을 소멸시킨다.
- Iwasawa 이론. [Iwasawa 대수](iwasawa-algebra.md)는 $\mathbb Z_p$ 를 군으로 삼은 군환을 완비화한 환이다.
- 매듭 불변량. 매듭 여공간의 무한 순환 덮개의 호몰로지는 $\mathbb Z\lbrack t,t^{-1}\rbrack=\mathbb Z\lbrack\mathbb Z\rbrack$ 가군이고, [Alexander 다항식](alexander-polynomial.md)이 이 가군에서 나온다.

# 연관 문서

## 선수지식

- [환](rings.md)
- [군의 표현](group-representations.md)

## 더 알아보기

- [Kaplansky 추측](kaplansky-conjectures.md)

#algebra #group_theory #ring_theory
