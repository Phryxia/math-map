# Siegel 모듈러 형식

# 개요

**Siegel 모듈러 형식(Siegel modular form)** 은 대칭행렬을 변수로 갖고 정수 심플렉틱 군의 작용에 대해 정해진 인수만큼 변하는 정칙함수다. [타원곡선](elliptic-curves.md)이 동형인지는 $j$ 불변량 하나로 판정되지만, 종수 $2$ 곡선의 [Jacobi 다양체](jacobian-variety.md)가 동형인지를 수 몇 개로 판정하려면 변수가 $2\times 2$ 대칭행렬인 함수가 있어야 한다. Siegel 모듈러 형식은 격자의 점마다 항을 놓고 더하는 방식으로 만들고, 같은 가중치의 두 형식의 비로 그런 불변량을 얻는다.

# 직관

종수 $2$ 곡선 두 개의 Jacobi 다양체가 동형인지를 수 몇 개로 판정하려 한다. 차원 $1$ 에서 그 일을 한 것이 $j$ 불변량이다. $\mathbb H$ 위에서 $\mathrm{SL_2}(\mathbb Z)$ 의 작용에 변하지 않는 [정칙함수](holomorphic-functions.md)를 만들려면 가장 단순하게 격자의 점마다 항을 하나 놓고 더한다.

$$
E_4(\tau)=\sum_{(m,n)\neq(0,0)}\frac{1}{(m\tau+n)^4}
$$

$\tau$ 를 $(a\tau+b)/(c\tau+d)$ 로 바꾸면 각 항의 분모 $m\tau+n$ 이 다음처럼 바뀐다.

$$
\begin{aligned}
m\frac{a\tau+b}{c\tau+d}+n&=\frac{(ma+nc)\tau+(mb+nd)}{c\tau+d}
\end{aligned}
$$

$(m,n)$ 이 $(0,0)$ 아닌 정수쌍을 모두 훑으면 $(ma+nc,\ mb+nd)$ 도 그렇게 훑으므로, 합은 같은 항들을 다른 순서로 센 것이다. 다만 각 항에 $(c\tau+d)^4$ 가 곱해져 있어 $E_4$ 는 불변이 아니고 그만큼 변한다.

$$
E_4\Bigl(\frac{a\tau+b}{c\tau+d}\Bigr)=(c\tau+d)^4E_4(\tau)
$$

인수 $(c\tau+d)^4$ 는 함수가 아니라 변환에 딸린 것이므로 같은 인수가 붙는 함수 둘의 비에서 약분된다. 판별식 $\Delta$ 에는 $(c\tau+d)^{12}$ 가 붙으니, 상수배를 무시하면 $j=E_4^3/\Delta$ 에서 인수가 사라진다.

차원 $g$ 에서 $\tau$ 는 $g\times g$ 대칭행렬이고 격자 기저를 바꾸는 군은 $\mathrm{Sp_{2g}}(\mathbb Z)$ 다. 작용이 $(A\tau+B)(C\tau+D)^{-1}$ 이므로 $(c\tau+d)$ 의 자리에 $g\times g$ [행렬](matrices.md) $C\tau+D$ 가 온다. 이것을 수로 만들려고 [행렬식](determinants.md)을 취해 인수 $\det(C\tau+D)^k$ 를 단다. 그러면 같은 $k$ 의 두 함수의 비가 $\mathrm{Sp_{2g}}(\mathbb Z)$ 에 불변이고, [Siegel 모듈라이 다양체](siegel-modular-variety.md) 위의 함수가 된다.

# 정의

가중치(weight) $k$, 차수(degree) $g$ 의 **Siegel 모듈러 형식(Siegel modular form)** 은 Siegel 상반공간 $\mathbb H_g$ 위의 정칙함수 $f$ 로, $\mathrm{Sp_{2g}}(\mathbb Z)$ 의 모든 원소에서 다음을 만족하는 것이다.

$$
\begin{aligned}
&\begin{pmatrix}A&B\cr C&D\end{pmatrix}\in \mathrm{Sp_{2g}}(\mathbb Z)\cr
&f\bigl((A\tau+B)(C\tau+D)^{-1}\bigr)=\det(C\tau+D)^k f(\tau)
\end{aligned}
$$

$A,B,C,D$ 는 $g\times g$ 블록이다. $g=1$ 이면 $\mathrm{Sp_2}(\mathbb Z)=\mathrm{SL_2}(\mathbb Z)$ 이고 조건이 모듈러 형식의 변환식과 같다. 이 공간을 $M_k(\Gamma_g)$ 라 쓴다. $g=1$ 에서는 첨점에서 정칙이라는 조건을 따로 붙이지만 $g\ge 2$ 에서는 Koecher 원리(Koecher principle)로 자동이다.

짝수 $k\gt g+1$ 에서 다음 Siegel [Eisenstein 급수](eisenstein-series.md)(Siegel Eisenstein series)는 가중치 $k$ 의 Siegel 모듈러 형식이다.

$$
E_k^{(g)}(\tau)=\sum_{(C,D)}\det(C\tau+D)^{-k}
$$

합은 $\mathrm{Sp_{2g}}(\mathbb Z)$ 의 아래 블록 행 $(C\thickspace D)$ 를 달린다. 왼쪽에 $\mathrm{GL_g}(\mathbb Z)$ 의 원소를 곱해 같아지는 행들은 하나로 묶는다. $g=1$ 이면 직관 절의 $E_4$ 를 상수배한 것이다.

## Fourier 전개

대각 블록이 $I_g$, 오른쪽 위 블록이 $S$, 왼쪽 아래 블록이 $0$ 인 원소는 $\tau$ 를 $\tau+S$ 로 보내고 $\det(C\tau+D)=1$ 이다. 그래서 $f$ 는 정수 대칭행렬 $S$ 만큼의 평행이동에 불변이고, 다음 전개가 있다.

$$
f(\tau)=\sum_{T}a(T)\thinspace e^{2\pi i\thinspace\mathrm{tr}(T\tau)}
$$

$T$ 는 대각성분이 정수, 비대각성분이 반정수인 대칭 $g\times g$ 행렬 전체를 달린다. $g=1$ 이면 $T$ 가 정수 하나이고 이 전개가 $q$ 전개다. $g=2$ 에서 대각 성분이 $1$, 비대각 성분이 $1/2$ 인 $T$ 는 $\det(2T)=3$ 인 양정부호 행렬이다.

## 첨점형식

$T$ 가 양정부호가 아닌 항의 계수 $a(T)$ 가 모두 $0$ 인 $f$ 를 **첨점형식(cusp form)** 이라 한다. 이 부분공간을 $S_k(\Gamma_g)$ 라 쓴다. $g=2$ 에서 가장 작은 가중치의 첨점형식은 가중치 $10$ 의 Igusa 형식 $\chi_{10}$ 이다.

## Siegel Φ 연산자

$\tau'\in\mathbb H_{g-1}$ 에 대해, 오른쪽 아래 성분만 허수축을 따라 무한대로 보내는 극한을 **Siegel Φ 연산자(Siegel Φ-operator)** 라 한다.

$$
(\Phi f)(\tau')=\lim_{t\to\infty}f\begin{pmatrix}\tau'&0\cr 0&it\end{pmatrix}
$$

극한이 존재하고 $\Phi f\in M_k(\Gamma_{g-1})$ 다. Fourier 계수로는 $\Phi f$ 의 $T'$ 번째 계수가 $f$ 의 $\mathrm{diag}(T',0)$ 번째 계수다.

# 성질

## Koecher 원리

$g\ge 2$ 이면 $f\in M_k(\Gamma_g)$ 의 Fourier 계수는 $T$ 가 반양정부호가 아닐 때 $0$ 이다[^1].

증명의 요지는 다음과 같다. $U\in \mathrm{GL_g}(\mathbb Z)$ 에 대해 블록 대각행렬 $\mathrm{diag}(U^{\mathsf T},U^{-1})$ 가 $\mathrm{Sp_{2g}}(\mathbb Z)$ 에 있고 $\tau$ 를 $U^{\mathsf T}\tau U$ 로 보내므로 $a(U^{\mathsf T}TU)=\det(U)^ka(T)$ 다. $\tau$ 의 허수부를 $Y$ 라 하자. $T$ 가 반양정부호가 아니면 $\mathrm{tr}(U^{\mathsf T}TU\cdot Y)$ 를 아래로 얼마든지 낮추는 $U$ 들이 있다. 그 무한 궤도 위에서 계수의 절댓값이 같으므로 급수가 수렴하지 못하고, 따라서 $a(T)=0$ 이다. $g=1$ 에서는 $\mathrm{GL_1}(\mathbb Z)=\lbrace\pm 1\rbrace$ 이라 궤도가 유한하고 이 논법이 통하지 않는다.

$g\ge 2$ 에서 첨점에서의 성장 조건을 정의에 넣지 않는 이유가 이것이다.

## 유한 차원성

$M_k(\Gamma_g)$ 는 유한차원이고, 가중치를 다 모은 $M_\ast(\Gamma_g)=\bigoplus_k M_k(\Gamma_g)$ 는 유한생성 등급환이다. 등급환이 유한생성이므로 그 $\mathrm{Proj}$ 가 사영다양체이고, 가중치가 충분히 큰 형식들이 $\mathcal A_g$ 를 그 사영다양체의 열린 부분집합으로 실현한다.

## Φ 연산자의 핵

$\Phi$ 의 핵이 $S_k(\Gamma_g)$ 다. 정의에서 $\Phi f$ 의 계수는 마지막 행과 열이 $0$ 인 $T$ 의 계수이고, 그런 $T$ 는 양정부호가 아니다. 따라서 $M_k(\Gamma_g)$ 는 첨점형식과 낮은 차수로 내려가는 부분으로 나뉘고, 차수 $g$ 의 계산을 $g-1$ 의 계산으로 옮길 수 있다.

## g=2 의 등급환

짝수 가중치 부분 $\bigoplus_k M_{2k}(\Gamma_2)$ 는 가중치 $4,6,10,12$ 의 형식 $E_4,E_6,\chi_{10},\chi_{12}$ 가 생성하는 다항환이다[^2]. 전체 환은 여기에 가중치 $35$ 의 첨점형식 $\chi_{35}$ 를 더해 얻고, 관계는 $\chi_{35}^2$ 가 앞 네 개의 다항식이라는 것 하나다. $\chi_{10}$ 의 영점 집합은 주편극 아벨 곡면이 두 타원곡선의 곱인 궤적이다. $\chi_{35}$ 의 영점 집합은 그 곱의 궤적과, 아벨 곡면이 추가 대합을 갖는 궤적의 합이다.

## Maass 승강

$k$ 가 짝수일 때 $S_k(\Gamma_2)$ 안에는 Fourier 계수 $a(T)$ 가 $\det(2T)$ 와 $T$ 의 성분의 최대공약수만으로 정해지는 부분공간(Maass Spezialschar)이 있다. 이것이 가중치 $2k-2$ 의 타원 첨점형식 공간과 동형이고[^3], 이 동형을 Saito–Kurokawa 올림(Saito–Kurokawa lift)이라 한다. 타원 첨점형식 $f$ 의 올림 $F$ 의 spinor L 함수는 다음처럼 쪼개진다.

$$
L_{\mathrm{spin}}(F,s)=\zeta(s-k+1)\thinspace\zeta(s-k+2)\thinspace L(f,s)
$$

제타 인수가 끼어 있어서 $F$ 는 일반화된 Ramanujan 추측의 계수 상한을 만족하지 않는다.

# 활용

- **Siegel 모듈라이 다양체의 사영 모델.** 등급환의 $\mathrm{Proj}$ 가 $\mathcal A_g$ 의 콤팩트화를 준다. $g=2$ 에서 $E_4,E_6,\chi_{10},\chi_{12}$ 의 비로 만드는 [Igusa 불변량](igusa-invariants.md)이 종수 $2$ 곡선의 동형류를 판정한다.
- **격자의 theta 급수.** 아래 문단에서 설명한다.
- **Galois 표현.** $S_k(\Gamma_2)$ 의 Hecke 고유형식에 $4$ 차원 [Galois 표현](galois-representations.md)이 대응한다. $\mathcal A_2$ 의 코호몰로지에서 그 표현을 뽑는 것이 [Langlands 강령](langlands-program.md)의 $\mathrm{GSp_4}$ 에 대한 경우다.
- **아벨 곡면의 판정.** $\chi_{10}$ 의 값이 $0$ 인지로 주편극 아벨 곡면이 Jacobi 다양체인지 두 타원곡선의 곱인지가 갈린다.

계수 $m$ 의 짝수 유니모듈러 격자 $L$ 에서 $g$ 개 벡터 $x=(x_1,\dots,x_g)\in L^g$ 를 고르고, 그 내적을 모은 행렬을 $G(x)$ 라 하자. $G(x)$ 의 $(i,j)$ 성분은 $\langle x_i,x_j\rangle$ 다. 다음 급수가 가중치 $m/2$, 차수 $g$ 의 Siegel 모듈러 형식이다.

$$
\theta_L^{(g)}(\tau)=\sum_{x\in L^g}e^{\pi i\thinspace\mathrm{tr}(G(x)\tau)}
$$

$g=1$ 이면 [theta 급수](theta-series.md)이고, 차수를 올리면 격자를 더 세밀하게 구별한다. $16$ 차원의 두 짝수 유니모듈러 격자 $E_8\oplus E_8$ 과 $D_{16}^+$ 는 차수 $1,2,3$ 의 theta 급수가 같고 차수 $4$ 에서 갈라진다. [Niemeier 격자](niemeier-lattices.md)의 구별에도 높은 차수의 theta 급수를 쓴다.

[^1]: M. Koecher, "Zur Theorie der Modulformen n-ten Grades I", Mathematische Zeitschrift **59** (1954), 399–416.

[^2]: J. Igusa, "On Siegel Modular Forms of Genus Two", American Journal of Mathematics **84** (1962), 175–200, 그리고 같은 제목의 II, **86** (1964), 392–412.

[^3]: H. Maass, "Über eine Spezialschar von Modulformen zweiten Grades", Inventiones Mathematicae **52** (1979), 95–104. 이 공간이 가중치 2k−2 의 첨점형식과 동형이라는 것은 A. N. Andrianov, "Modular descent and the Saito–Kurokawa conjecture", Inventiones Mathematicae **53** (1979), 267–280 과 D. Zagier, "Sur la conjecture de Saito–Kurokawa", Séminaire de Théorie des Nombres, Paris 1979–80, 371–394.

# 연관 문서

## 선수지식

- [모듈러 형식](modular-forms.md)
- [Siegel 모듈라이 다양체](siegel-modular-variety.md)

## 더 알아보기

- [Jacobi 형식](jacobi-forms.md)
- [Igusa 불변량](igusa-invariants.md)

#number_theory #complex_analysis #algebra
