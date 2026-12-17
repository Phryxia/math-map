# Lidskii–Vishik–Lyusternik 섭동 이론

# 개요

**Lidskii–Vishik–Lyusternik 섭동 이론(Lidskii–Vishik–Lyusternik perturbation theory)** 은 대각화되지 않는 행렬에 작은 섭동을 더했을 때 겹친 [고윳값](eigenvalues.md)이 어떤 크기와 방향으로 갈라지는지 첫 항을 계산하는 이론이다. 오른쪽 위 성분만 $1$ 인 $2\times 2$ 행렬은 고윳값이 $0$ 하나뿐인데, 왼쪽 아래에 $10^{-10}$ 을 넣으면 고윳값이 $\pm 10^{-5}$ 로 갈라져 섭동보다 십만 배 크게 움직인다. 이 이론은 갈라진 고윳값의 첫 항을 Jordan 사슬의 양 끝 벡터와 섭동 행렬의 곱 하나로 적는다.

# 직관

다음 두 행렬을 본다.

$$
\begin{gathered}
J=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}\cr
E=\begin{pmatrix}a&b\cr c&d\end{pmatrix}
\end{gathered}
$$

$J$ 는 고윳값이 $0$ 이고 고유벡터가 $e_1$ 하나뿐이며, $E$ 는 섭동의 방향이다. $J+\varepsilon E$ 의 특성다항식은 다음 다항식이다.

$$
\lambda^2-\varepsilon(a+d)\lambda+\varepsilon^2(ad-bc)-\varepsilon c
$$

$\varepsilon$ 이 작을 때 가장 큰 항은 $\lambda^2$ 과 $-\varepsilon c$ 이므로 $\lambda\approx\pm\sqrt{c\varepsilon}$ 이다. 고윳값의 움직임은 $\varepsilon$ 이 아니라 $\sqrt\varepsilon$ 의 크기이고, 첫 항을 정하는 것은 $E$ 의 네 성분 가운데 왼쪽 아래의 $c$ 하나다.

$c=0$ 이면 특성다항식이 $(\lambda-\varepsilon a)(\lambda-\varepsilon d)$ 가 되어 고윳값은 $\varepsilon a$, $\varepsilon d$ 로 $\varepsilon$ 의 크기만 움직인다. $c$ 는 $J$ 의 고유벡터 $e_1$ 에 $E$ 를 곱한 뒤, 왼쪽 고유벡터 $e_2$ 로 잰 값 $e_2^{\mathsf T}Ee_1$ 이다.

# 정의

$\lambda$ 가 $n\times n$ 행렬 $A$ 의 고윳값이고, [Jordan 표준형](jordan-canonical-form.md) $A=PJP^{-1}$ 에서 $\lambda$ 의 Jordan 블록이 크기 $m$ 인 것 하나뿐이라 하자. 그 블록이 $J$ 의 처음 $m$ 행과 열을 차지하도록 두고 다음 두 벡터를 정한다.

$$
\begin{gathered}
x=Pe_1\cr
y^{\ast}=e_m^{\mathsf T}P^{-1}
\end{gathered}
$$

$x$ 는 오른쪽 고유벡터, $y$ 는 왼쪽 고유벡터이고 $y^{\ast}x=0$ 이다($m\ge 2$). 직관 절은 $P=I$, $m=2$ 이고 $x=e_1$, $y=e_2$, $y^{\ast}Ex=c$ 다.

# 성질

## 첫 항 공식

$E$ 가 고정된 행렬이고 $y^{\ast}Ex\ne 0$ 이면 $A+\varepsilon E$ 는 $\lambda$ 근처에 고윳값 $m$ 개를 가지고, 그 고윳값은 다음 식으로 주어진다[^1][^2].

$$
\lambda_j(\varepsilon)=\lambda+\omega^j(y^{\ast}Ex)^{1/m}\varepsilon^{1/m}+o(\varepsilon^{1/m})
$$

여기서 $j=0,\dots,m-1$ 이고 $\omega=e^{2\pi i/m}$ 이며, $(y^{\ast}Ex)^{1/m}$ 은 $m$ 제곱근 하나다. 갈라진 고윳값은 $\lambda$ 를 중심으로 반지름 $\vert y^{\ast}Ex\vert^{1/m}\varepsilon^{1/m}$ 인 원 위에 정 $m$ 각형으로 놓인다.

증명은 $E$ 를 $P^{-1}EP$ 로 바꾸어 $A$ 를 Jordan 블록으로 두는 데서 시작한다. 그러면 크기 $m$ 인 블록 $J_m(\lambda)$ 에 대해 $\det(zI-J_m(\lambda)-\varepsilon F)$ 를 $z-\lambda=\mu$ 로 전개하면 $\mu^m-\varepsilon F_{m1}$ 이 남고, 나머지 항은 모두 $\varepsilon\mu^k$ ($k\ge 1$) 이거나 $\varepsilon^2$ 이상이다. $F_{m1}=y^{\ast}Ex$ 이므로 $\mu^m\approx\varepsilon y^{\ast}Ex$ 다.

## 고윳값 조건수와 비교

$m\ge 2$ 이면 $\vert\lambda_j(\varepsilon)-\lambda\vert/\varepsilon$ 이 $\varepsilon\to 0$ 에서 무한대로 가므로, [고윳값 조건수](eigenvalue-condition-number.md) $\kappa(\lambda)=\Vert x\Vert\Vert y\Vert/\vert y^{\ast}x\vert$ 의 분모 $y^{\ast}x=0$ 과 맞는다. 단순 고윳값에서는 같은 공식이 $m=1$ 인 경우로 1차 섭동 $\lambda+\varepsilon y^{\ast}Ex/y^{\ast}x$ 가 된다.

## 여러 블록과 Newton 다각형

$\lambda$ 에 크기가 가장 큰 $m$ 인 Jordan 블록이 $k$ 개 있으면, 각 블록에서 위와 같이 $x_i$, $y_i$ 를 정해 $k\times k$ 행렬 $\Phi=(y_i^{\ast}Ex_j)$ 를 만든다. $\Phi$ 의 고윳값 $\phi_1,\dots,\phi_k$ 가 $0$ 이 아니면 $km$ 개의 고윳값이 $\lambda+(\phi_i\varepsilon)^{1/m}$ 의 꼴로 갈라진다[^1]. $y^{\ast}Ex=0$ 처럼 첫 항이 사라지면 특성다항식의 계수 크기를 [Newton 다각형](newton-polygon.md)으로 비교해 다음 차수를 정하고, 직관 절의 $c=0$ 이 그 예다[^3].

# 활용

- 결함 고윳값의 수치 계산. 크기 $m$ 인 Jordan 블록의 고윳값을 반올림 단위 $u$ 의 산술로 계산하면 반지름 약 $u^{1/m}$ 인 원 위에 흩어진다. $m=10$, $u=10^{-16}$ 이면 반지름이 약 $0.025$ 이고, 이것이 [의사스펙트럼](pseudospectra.md)의 Jordan 블록 원판과 같은 크기다.
- 예외점 감지기. 손실과 이득을 맞춘 광 공진기는 매개변수를 조절해 두 공진 모드가 하나의 Jordan 블록으로 합쳐지는 예외점(exceptional point)에 둘 수 있다. 바깥 섭동 $\varepsilon$ 이 주파수를 $\sqrt\varepsilon$ 의 크기로 가르므로 작은 섭동을 크게 읽는다[^4].
- 매개변수에 따른 고유진동수. 회전하는 축이나 감쇠가 있는 진동계에서 두 진동수가 만나는 매개변수 값 근처의 갈라짐을 첫 항 공식으로 계산한다.

[^1]: V. B. Lidskii, "Perturbation theory of non-conjugate operators", *USSR Computational Mathematics and Mathematical Physics* 6 (1966), 73–85.
[^2]: M. I. Vishik and L. A. Lyusternik, "The solution of some perturbation problems for matrices and selfadjoint or non-selfadjoint differential equations I", *Russian Mathematical Surveys* 15 (1960), 1–73.
[^3]: J. Moro, J. V. Burke, M. L. Overton, "On the Lidskii–Vishik–Lyusternik perturbation theory for eigenvalues of matrices with arbitrary Jordan structure", *SIAM Journal on Matrix Analysis and Applications* 18 (1997), 793–817.
[^4]: J. Wiersig, "Enhancing the sensitivity of frequency and energy splitting detection by using exceptional points", *Physical Review Letters* 112 (2014), 203901.

# 연관 문서

## 선수지식

- [고윳값 조건수](eigenvalue-condition-number.md)
- [Jordan 표준형](jordan-canonical-form.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #analysis #computation
