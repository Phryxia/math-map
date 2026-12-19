# Schubert 계산

# 개요

**Schubert 계산(Schubert calculus)** 은 선형 부분공간의 배치에 걸린 교차 조건을 만족하는 부분공간의 개수를 세는 방법이다. 3 차원 공간에서 일반 위치에 있는 직선 네 개와 모두 만나는 직선은 $2$ 개인데, 이 수를 직선의 방정식을 풀어 얻으려면 연립방정식이 금방 커진다. Schubert 계산은 조건마다 [Grassmann 다양체](grassmannian.md)의 코호몰로지류 하나를 대응시키고, 개수를 그 류들의 곱으로 계산한다.

# 직관

$\mathbb P^3$ 의 직선은 $\mathbb C^4$ 의 2 차원 부분공간이므로 $\mathrm{Gr}(2,4)$ 의 점이고 이 공간은 4 차원이다. 주어진 직선 $L$ 에 대해 $L$ 과 만나는 직선들의 집합은 $\mathrm{Gr}(2,4)$ 안에서 여차원 $1$ 의 부분다양체다. 조건 하나가 자유도 하나를 줄이므로 조건 네 개를 걸면 $4-4=0$ 차원, 곧 유한 개의 점이 남는다.

각 조건의 [코호몰로지](cohomology.md)류를 곱해 그 개수를 센다. 네 조건이 모두 같은 류 $\sigma_1$ 을 주므로 계산할 것은 다음 류다.

$$
\sigma_1^4\in H^8(\mathrm{Gr}(2,4))
$$

최고 차수 코호몰로지가 1 차원이므로 결과가 정수 배수로 나오고, 그 정수가 $2$ 다.

# 정의

## Grassmann 다양체와 Schubert 세포

$\mathrm{Gr}(k,n)=\lbrace V\le\mathbb C^n:\dim V=k\rbrace$ 는 $\mathbb C^n$ 의 $k$ 차원 부분공간 전체다. 기준 깃발 $F_\bullet$ 을 고정하고, $\lambda=(\lambda_1\ge\cdots\ge\lambda_k)$ 와 $\lambda_1\le n-k$ 에 대해 다음 집합을 **Schubert 다양체(Schubert variety)** 라 한다.

$$
\Omega_\lambda=\lbrace V:\dim(V\cap F_{n-k+i-\lambda_i})\ge i\rbrace
$$

조건은 $1\le i\le k$ 인 모든 $i$ 에 대해 건다. 그 기본류 $\sigma_\lambda\in H^{2|\lambda|}(\mathrm{Gr}(k,n))$ 를 **Schubert 류(Schubert class)** 라 한다.

$\mathrm{Gr}(2,4)$ 에서 $\lambda=(1)$ 이면 조건은 $i=1$ 일 때 $\dim(V\cap F_2)\ge1$ 이고 $i=2$ 일 때는 자명하다. $F_2$ 가 $\mathbb P^3$ 의 직선 $L$ 이므로 $\Omega_{(1)}$ 은 $L$ 과 만나는 직선 전체이고, 직관 절의 류가 $\sigma_1=\sigma_{(1)}$ 이다.

# 성질

## 세포 분해와 코호몰로지 기저

$\mathrm{Gr}(k,n)$ 은 차원 $k(n-k)$ 의 매끄러운 사영다양체다. $\Omega_\lambda$ 의 열린 부분이 세포 $\cong\mathbb C^{k(n-k)-|\lambda|}$ 이고 여차원이 $|\lambda|$ 다. 이 분해는 [Borel–Weil–Bott 정리](borel-weil-bott.md)의 Bruhat 분해를 Grassmann 다양체로 내린 것이다.

세포가 전부 짝수 실차원이라 경계사상이 $0$ 이고 코호몰로지가 세포로 자유생성된다. 곧 다음 직합 분해가 있다.

$$
H^\ast(\mathrm{Gr}(k,n),\mathbb Z)=\bigoplus\mathbb Z\thinspace\sigma_\lambda
$$

직합은 $k\times(n-k)$ 상자 안에 들어가는 Young 도형 $\lambda$ 에 걸친다. 기저의 개수는 그런 도형의 개수 $\binom{n}{k}$ 다.

## 곱셈 구조

두 Schubert 류의 곱은 다음 꼴로 전개된다.

$$
\sigma_\lambda\cdot\sigma_\mu=\sum c^{\nu}_{\lambda\mu}\thinspace\sigma_\nu
$$

합은 $k\times(n-k)$ 상자 안의 $\nu$ 에 걸친다. $c^\nu_{\lambda\mu}$ 는 Littlewood–Richardson 계수이고[^1] $|\nu|=|\lambda|+|\mu|$ 인 항만 남는다. 두 특수한 경우를 쓴다.

- Pieri 규칙. $\sigma_p\cdot\sigma_\lambda$ 는 $\sigma_\mu$ 들의 합이다. 합은 $\lambda\subseteq\mu$ 이고 $|\mu|=|\lambda|+p$ 이며 $\mu/\lambda$ 가 각 열에 많아야 한 상자인(수평 띠) $\mu$ 들에 걸친다.
- Giambelli 공식. 임의의 $\sigma_\lambda$ 가 특수류 $\sigma_p$ 들의 [행렬식](determinants.md)으로 쓰인다. $\sigma_\lambda$ 는 $(i,j)$ 성분이 $\sigma_{\lambda_i+j-i}$ 인 $k\times k$ 행렬의 행렬식이다.

두 규칙에서 환 $H^\ast(\mathrm{Gr}(k,n))$ 이 $\sigma_1,\dots,\sigma_{n-k}$ 로 생성됨이 나온다.

[Schur 다항식](schur-polynomials.md) $s_\lambda$ 를 $\sigma_\lambda$ 로 보내고 상자를 벗어나는 $\lambda$ 를 $0$ 으로 보내는 사상은 대칭함수환에서 $H^\ast(\mathrm{Gr}(k,n))$ 으로 가는 전사 환 준동형이다. 그래서 두 곱셈이 일치한다.

## Poincaré 다항식

세포가 여차원 $|\lambda|$ 이므로 Poincaré 다항식은 다음 값이다.

$$
\sum\dim H^{2i}(\mathrm{Gr}(k,n))\thinspace q^{i}=\sum q^{|\lambda|}={\binom{n}{k}}_q
$$

첫 합은 $i$ 에, 둘째 합은 상자 안의 $\lambda$ 에 걸친다. 우변은 $q$ 이항계수다. $q=1$ 을 넣으면 $\binom{n}{k}$ 로 기저의 개수가 나온다.

## 쌍대성과 적분

여차원이 상보적인 두 류의 곱이 최고류의 배수이고, 그 계수가 교차수다. $\lambda^\vee$ 를 $\lambda$ 의 상자 여집합을 180 도 돌린 도형이라 하면 다음 등식이 성립한다.

$$
\int_{\mathrm{Gr}(k,n)}\sigma_\lambda\cdot\sigma_\mu=\delta_{\mu,\lambda^\vee}
$$

교차 쌍에 대한 Schubert 기저의 쌍대 기저는 다시 Schubert 기저이고, $\sigma_\lambda$ 의 짝은 $\sigma_{\lambda^\vee}$ 다. 열거 문제의 답이 음이 아닌 정수로 나오는 것이 이 구조에서 온다.

## σ₁ 의 거듭제곱

[Pieri 규칙](pieri-rule.md)에서 $\sigma_1\cdot\sigma_\lambda$ 는 $\lambda$ 에 상자 하나를 더해 얻는 유효한 도형들의 합이다. $N=k(n-k)$ 이면 $\sigma_1^N$ 이 최고 차수에 도달하고, 그 계수는 빈 도형에서 상자를 하나씩 채워 $k\times(n-k)$ 직사각형에 이르는 경로의 수, 곧 그 직사각형의 표준 Young 배열 개수다.

$\mathrm{Gr}(2,4)$ 에서 $2\times2$ 직사각형의 표준 Young 배열은 둘이므로 $\sigma_1^4$ 의 계수가 $2$ 다.

## 계수의 비음성

Littlewood–Richardson 계수는 음이 아닌 정수다. 조합적으로는 격자 낱말 조건을 만족하는 반표준 배열의 개수이고 기하적으로는 실제 교차점의 개수다. 이 계수가 $0$ 인지 묻는 조합 질문이 기하 질문이 된다.

Hermite [행렬](matrices.md) 세 개의 고윳값이 언제 $A+B=C$ 를 만족할 수 있는지 묻는 Horn 문제가 $c^\nu_{\lambda\mu}\gt 0$ 인 조건으로 환원되고, Knutson–Tao 의 포화 정리가 그 조건을 선형 부등식으로 기술한다.

## 실수체 위의 해

$\mathbb C$ 위에서 답이 $N$ 이어도 $\mathbb R$ 위의 실해가 $N$ 개라는 보장은 없다. Grassmann 다양체의 Schubert 문제에서는 적절히 배치하면 모든 해가 [실수](real-numbers.md)인 경우가 존재한다. Sottile 이 정식화한 Shapiro 추측을 Mukhin–Tarasov–Varchenko 가 Gaudin 모형의 스펙트럼 이론으로 증명했다.

## 양자 코호몰로지 변형

$\mathrm{Gr}(k,n)$ 의 코호몰로지환을 유리곡선 세기로 변형한 것이 양자 코호몰로지환이고 구조상수가 [Gromov–Witten 불변량](gromov-witten-invariants.md)이다. 그 환은 Bertram 의 양자 Pieri 규칙으로 기술되고 [아핀 Lie 대수](affine-lie-algebras.md)의 융합 규칙과 일치한다.

# 활용

## 4 직선 문제

$\mathrm{Gr}(2,4)$ 의 $2$ 가 Schubert 의 답이고 상자를 채우는 경우의 수로 나온다. $\mathrm{Gr}(2,n)$ 의 값은 두 줄 직사각형의 표준 배열 수라 [Catalan 수](catalan-numbers.md)이고, $\mathrm{Gr}(2,5)$ 의 $5$ 와 $\mathrm{Gr}(2,6)$ 의 $14$ 가 그 예다. $\mathrm{Gr}(3,6)$ 의 $42$ 는 세 줄 직사각형에서 나오는데, 이 값도 Catalan 수와 같다.

$\sigma_1^{k(n-k)}$ 은 일반 위치의 여차원 $1$ 조건을 차원만큼 걸었을 때의 해의 개수이고, 그것이 상자를 한 칸씩 채우는 순서의 개수와 같다. Hilbert 의 15 번 문제는 이 대응을 교차이론으로 세우는 작업이었다.

## 열거기하, 표현론, 행렬 스펙트럼

- 열거기하. 이차곡면에 놓인 직선, 주어진 곡선과 만나는 평면 같은 고전 문제가 이 틀에서 계산된다.
- 표현론. 구조상수가 $\mathrm{GL}(n)$ [텐서곱](tensor-products.md) 분해의 Littlewood–Richardson 계수와 같다. 한쪽 계산이 다른 쪽 답을 준다.
- 행렬 스펙트럼. Horn 문제와 포화 정리[^2]를 통해 Hermite 행렬 합의 [고윳값](eigenvalues.md) 문제로 이어진다.
- 양자 코호몰로지와 등각장론. Witten 에 따르면 $\mathrm{Gr}(k,n)$ 의 양자 변형의 구조상수가 $\mathrm U(k)$ 레벨 $n-k$ 의 융합 규칙과 일치한다.

[^1]: W. Fulton, *Young Tableaux*, Cambridge, 1997. 9 장이 Schubert 계산과 [Littlewood–Richardson 규칙](littlewood-richardson.md)의 표준 서술이다.

[^2]: A. Knutson, T. Tao, *The honeycomb model of GLₙ(C) tensor products I*, JAMS 12 (1999). 포화 정리.

# 연관 문서

## 선수지식

- [Grassmann 다양체](grassmannian.md)
- [Borel–Weil–Bott 정리](borel-weil-bott.md)
- [Schur 다항식](schur-polynomials.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #combinatorics #differential_geometry #computation
