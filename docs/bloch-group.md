# Bloch 군

# 개요

**Bloch 군(Bloch group)** 은 체의 원소를 생성원으로 하는 자유 아벨군을 이중로그의 함수방정식으로 나눈 군이다. 8자 매듭의 여집합은 정이상사면체 두 개로도, 모양이 다른 사면체 세 개로도 자를 수 있어서, 사면체의 모양을 적은 [복소수](complex-numbers.md)의 목록은 자르는 방법에 따라 달라진다. 목록을 형식적 합으로 보고 자르는 방법을 바꿀 때 생기는 차이를 모두 $0$ 으로 놓으면, 남는 원소는 다양체에만 의존하고 그 원소에서 부피가 계산된다.

# 직관

쌍곡 3 다양체의 부피는 다양체를 이상 사면체로 잘라서 센다. 8자 매듭의 여집합은 정이상사면체 두 개로 분할되고, 사면체 하나의 부피가 $3\Lambda(\pi/3)=1.0149416\ldots$ 이므로 전체 부피는 $2.0298832\ldots$ 다. 여기서 $\Lambda$ 는 [Lobachevsky 함수](lobachevsky-function.md)다.

같은 여집합을 사면체 세 개로 자르는 분할도 있고, 그때 사면체의 모양을 정하는 복소수는 정이상사면체의 $e^{i\pi/3}$ 와 전혀 다른 값 셋이 된다. 두 분할에서 부피의 합은 같다.

그러므로 모양값의 목록 $(z_1,\dots,z_n)$ 은 다양체의 불변량이 아니다. 목록을 바꾸면서 합 $D(z_1)+\cdots+D(z_n)$ 을 보존하는 변형이 있고, 그 변형들을 모두 상쇄한 뒤 남는 것이 불변량이다. 여기서 $D$ 는 사면체 하나의 부피를 모양값으로 적은 Bloch–Wigner 이중로그다.

변형의 목록은 $D$ 가 만족하는 등식에서 나온다. $D$ 는 다음 다섯 항 등식을 만족한다.

$$
D(x)-D(y)+D\Big(\frac yx\Big)-D\Big(\frac{1-x^{-1}}{1-y^{-1}}\Big)+D\Big(\frac{1-x}{1-y}\Big)=0
$$

모양값의 목록을 형식적 합 $\lbrack z_1\rbrack+\cdots+\lbrack z_n\rbrack$ 으로 보고 이 등식으로 나눈 군을 만들면, 분할을 바꾸어도 그 군의 원소는 변하지 않는다. 그 군이 Bloch 군이고 $D$ 는 그 군 위의 준동형이 된다.

# 정의

## Bloch–Wigner 이중로그

이중로그(dilogarithm) $\mathrm{Li}_2$ 와 **Bloch–Wigner 이중로그(Bloch–Wigner dilogarithm)** $D$ 는 다음 식으로 정의한다.

$$
\begin{gathered}
\mathrm{Li}_2(z)=\sum\frac{z^n}{n^2}\cr
D(z)=\mathrm{Im}\thinspace\mathrm{Li}_2(z)+\arg(1-z)\log\vert z\vert
\end{gathered}
$$

합은 $n\ge1$ 에 걸치고, $\vert z\vert\le1$ 밖에서는 해석적 연속으로 $\mathrm{Li}_2$ 를 정한다. $z=e^{i\pi/3}$ 이면 $\log\vert z\vert=0$ 이므로 $D(z)$ 는 다음 값이다.

$$
D(e^{i\pi/3})=\mathrm{Im}\thinspace\mathrm{Li}_2(e^{i\pi/3})=\sum\frac{\sin(n\pi/3)}{n^2}=1.0149416\ldots
$$

합은 $n\ge1$ 에 걸친다. 이 값은 직관 절의 정이상사면체 하나의 부피다.

$z$ 가 $1$ 보다 작은 실수이면 $\mathrm{Li}_2(z)$ 가 실수이고 $\arg(1-z)=0$ 이므로 $D(z)=0$ 이다.

## 전 Bloch 군

$F$ 를 체, $F^\flat=F\setminus\lbrace 0,1\rbrace$ 이라 한다. $\mathbb Z\lbrack F^\flat\rbrack$ 는 $x\in F^\flat$ 마다 생성원 $\lbrack x\rbrack$ 를 하나 둔 자유 아벨군이다. $x\ne y$ 인 $x,y\in F^\flat$ 마다 다음 원소를 생각한다.

$$
\lbrack x\rbrack-\lbrack y\rbrack+\Big\lbrack\frac yx\Big\rbrack-\Big\lbrack\frac{1-x^{-1}}{1-y^{-1}}\Big\rbrack+\Big\lbrack\frac{1-x}{1-y}\Big\rbrack
$$

이 원소를 $0$ 으로 두는 관계를 **다섯 항 관계(five-term relation)** 라 한다. **전 Bloch 군(pre-Bloch group)** $\mathcal P(F)$ 는 $\mathbb Z\lbrack F^\flat\rbrack$ 를 이런 원소들이 생성하는 부분군으로 나눈 몫군이다.

다섯 항은 사영직선 위의 다섯 점이 만드는 복비의 다섯 가지 조합이다. 네 점의 복비가 $x$ 이고 한 점을 더하면 네 점을 고르는 방법이 다섯이고, 각 선택의 복비가 위 다섯 인자다.

$F=\mathbb Q$, $x=2$, $y=-1$ 이면 다섯 인자가 $2,\thinspace -1,\thinspace -1/2,\thinspace 1/4,\thinspace -1/2$ 이므로 $\mathcal P(\mathbb Q)$ 에서 $\lbrack 2\rbrack-\lbrack -1\rbrack+2\lbrack -1/2\rbrack-\lbrack 1/4\rbrack=0$ 이다.

## Bloch 군

$\wedge^2F^\times$ 를 곱셈군 $F^\times$ 의 두 번째 외부거듭제곱이라 한다. 다음 사상을 생각한다.

$$
\lambda:\mathcal P(F)\to\wedge^2F^\times,\thinspace\lbrack x\rbrack\mapsto x\wedge(1-x)
$$

이 사상은 다섯 항 관계를 $0$ 으로 보내므로 잘 정의된다. **Bloch 군** $B(F)$ 는 $\lambda$ 의 핵이다.

$x\in F^\flat$ 이면 $\lambda$ 는 $\lbrack x\rbrack+\lbrack 1-x\rbrack$ 를 다음 값으로 보낸다.

$$
x\wedge(1-x)+(1-x)\wedge x=0
$$

그래서 $\lbrack x\rbrack+\lbrack 1-x\rbrack$ 는 $B(F)$ 의 원소다.

# 성질

## 이중로그의 연속성

$\mathrm{Li}_2$ 는 $z=1$ 에서 분기하므로 $\vert z\vert\lt 1$ 밖에서 한 값으로 정해지지 않는다. $D$ 는 분기의 차이가 $\arg(1-z)\log\vert z\vert$ 항에서 상쇄되어 $\mathbb C\setminus\lbrace 0,1\rbrace$ 에서 실해석적이고, $0$ 과 $1$ 에서 값 $0$ 으로 연속 확장된다. 이상 사면체의 모양값이 $z$ 이면 그 부피가 $D(z)$ 다.

## 다섯 항 관계와 이중로그

Abel 의 정리에 따르면, $x\ne y$ 인 $x,y\in\mathbb C^\flat$ 에 대해 다섯 항 관계에서 $\lbrack\cdot\rbrack$ 를 $D(\cdot)$ 로 바꾼 등식이 성립한다.

증명은 $y$ 를 고정하고 양변을 $x$ 에 대해 미분하는 것으로 한다. $\mathrm{Li}_2$ 의 미분이 $-\log(1-z)/z$ 이므로 다섯 항의 미분은 로그의 값들로 적히고, 로그의 덧셈 법칙으로 합이 $0$ 이 된다. 한 점에서 등식을 확인하면 전 영역에서 성립한다.

그래서 $D$ 는 준동형 $\mathcal P(\mathbb C)\to\mathbb R$ 로 내려가고, 제한하면 $B(\mathbb C)\to\mathbb R$ 를 얻는다.

## Suslin 정리

Suslin 의 정리에 따르면, $F$ 가 표수 $0$ 의 대수적으로 닫힌 체일 때 다음 [완전열](exact-sequences.md)이 있다[^1].

$$
0\to\mathbb Q/\mathbb Z\to K_3^{\mathrm{ind}}(F)\to B(F)\to 0
$$

$K_3^{\mathrm{ind}}(F)=K_3(F)/K_3^{M}(F)$ 는 $K_3$ 에서 [Milnor K 이론](milnor-k-theory.md)의 상을 뺀 몫이다. 왼쪽 항이 꼬임군이므로 유리수를 곱해 보면 $B(F)\otimes\mathbb Q$ 와 $K_3^{\mathrm{ind}}(F)\otimes\mathbb Q$ 가 동형이다. [대수적 K 이론](algebraic-k-theory.md)의 정의는 [분류공간](classifying-spaces.md)의 [호모토피군](homotopy-groups.md)이고 Bloch 군의 정의는 생성원과 관계이므로, 이 정리가 $K_3$ 을 체의 원소로 적는 표현을 준다.

## Borel 조절자

수체 $k$ 와 $n\ge2$ 에 대해 Borel 은 다음 준동형을 만들었다.

$$
r_n:K_{2n-1}(k)\to\mathbb R^{d_n}
$$

이것이 **Borel 조절자**다. $d_n$ 은 $n$ 이 짝수일 때 복소 자리의 수, 홀수일 때 실 자리와 복소 자리의 수를 더한 값이다.

Borel 의 정리에 따르면, $r_n$ 의 핵은 꼬임이고 상은 격자다. 그 격자의 공변량은 $\zeta_k$ 의 $s=1-n$ 에서 Taylor 전개 첫 항의 계수 $\zeta_k^{*}(1-n)$ 과 $0$ 이 아닌 유리수 배만큼 차이 난다[^2]. 함수방정식으로 옮기면 이 값은 $\zeta_k(n)$ 에 $\pi$ 의 거듭제곱과 판별식의 제곱근을 곱한 것과 같다.

$n=2$ 에서 $r_2$ 의 정의역은 $K_3(k)$ 이고 치역은 복소 자리의 수만큼의 [실수](real-numbers.md)다. Suslin 정리로 $K_3^{\mathrm{ind}}(\mathbb C)$ 를 $B(\mathbb C)$ 로 바꾸면 $r_2$ 의 각 성분이 $D$ 의 유리수 배가 된다. 그래서 $n=2$ 인 Borel 정리는 $\zeta_k(2)$ 를 $B(k)$ 의 원소에서 계산한 $D$ 값으로 표현한다.

## 쌍곡 부피

Neumann 과 Yang 에 따르면, 유한 부피 완비 쌍곡 3 다양체 $M$ 은 Bloch 군의 원소 $\beta(M)$ 을 정하고 $D(\beta(M))=\mathrm{Vol}(M)$ 이다. 이 원소는 유리수 계수로 보면 $M$ 의 불변 대각합체 $k_M$ 에서 온 원소, 곧 $B(k_M)\otimes\mathbb Q$ 의 원소다[^3].

증명은 세 단계다. 이상 사면체 분할의 모양값 $z_i$ 로 $\lbrack z_1\rbrack+\cdots+\lbrack z_n\rbrack\in\mathcal P(k_M)$ 를 만든다. 모서리 조건과 cusp 조건이 이 원소의 $\lambda$ 값을 $0$ 으로 만들므로 이 원소가 Bloch 군에 들어간다. 두 분할 사이를 잇는 Pachner 이동 하나하나가 다섯 항 관계이므로 원소는 분할에 의존하지 않는다.

$\beta(M)$ 은 수체 $k_M$ 의 원소들로 적히는 대수적 대상이지만, $D$ 는 초월함수다. 그래서 부피는 대수적 대상에서 초월함수로 계산한 조절자 값이 된다.

# 활용

- **쌍곡 3 다양체의 부피.** [쌍곡 3 다양체](hyperbolic-3-manifolds.md)의 부피 공식에 나오는 모양값의 목록을 분할에 무관한 불변량으로 바꾼다. 부피는 초월함수의 값인데 불변 대각합체는 수체라는 대비를 조절자로 설명한다.
- **Dedekind 제타의 특수값.** $n=2$ 인 Borel 정리가 수체 $k$ 의 $\zeta_k(2)$ 를 $B(k)$ 의 원소들의 $D$ 값으로 적는다. 고차 조절자로 $\zeta_k(n)$ 을 $n$ 차 다중로그(polylogarithm)로 적으려는 것이 Zagier 추측이다.
- **$K_3$ 의 계산.** 대수적 K 이론의 $K_3^{\mathrm{ind}}$ 를 생성원과 관계로 제시한다. 대수적으로 닫히지 않은 체에서는 Suslin 정리 대신 $B(F)$ 와 $K_3^{\mathrm{ind}}(F)$ 사이의 사상만 남고, 그 사상의 핵과 여핵이 체의 산술을 담는다.
- **볼륨 추측의 진술.** [볼륨 추측](volume-conjecture.md)이 비교하는 두 양 가운데 쌍곡 부피 쪽을 $\beta(M)$ 의 조절자로 바꾸어, Chern–Simons 불변량을 함께 담는 복소 판본으로 적는다.

[^1]: A. A. Suslin, "K₃ of a field, and the Bloch group", Proceedings of the Steklov Institute of Mathematics 183 (1991), 217–239.

[^2]: A. Borel, "Cohomologie de SLₙ et valeurs de fonctions zêta aux points entiers", Annali della Scuola Normale Superiore di Pisa 4 (1977), 613–636.

[^3]: W. D. Neumann, J. Yang, "Bloch invariants of hyperbolic 3-manifolds", Duke Mathematical Journal 96 (1999), 29–59.

# 연관 문서

## 선수지식

- [대수적 K 이론](algebraic-k-theory.md)
- [쌍곡 3 다양체](hyperbolic-3-manifolds.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #number_theory #differential_geometry
