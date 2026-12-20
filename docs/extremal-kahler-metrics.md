# 극값 Kähler 계량

# 개요

**극값 Kähler 계량(extremal Kähler metric)** 은 한 Kähler 류 안에서 스칼라 곡률의 제곱 적분을 가장 작게 만드는 계량이다. 달걀 모양의 구면과 둥근 구면은 겉넓이가 같아도 곡률이 고르게 퍼진 정도가 다르고, 곡률을 제곱해 적분하면 둥근 구면이 가장 작다. 극값 Kähler 계량은 곡률이 상수인 계량이 없는 다양체에서도 이 적분을 가장 작게 만드는 계량을 찾아, 그 계량의 곡률이 정칙 벡터장을 따라 변한다는 것으로 상수 곡률을 대신한다.

# 직관

겉넓이가 $4\pi$ 인 구면 위의 계량에서 Gauss 곡률을 $K$ 라 하면 [Gauss–Bonnet 정리](gauss-bonnet.md)로 $\int K\thinspace dA=4\pi$ 다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음 부등식이 나온다.

$$
\int K^2\thinspace dA\ \ge\ \frac{\bigl(\int K\thinspace dA\bigr)^2}{\int dA}=4\pi
$$

등호는 $K$ 가 상수일 때, 곧 둥근 구면에서만 성립한다. $K$ 의 적분은 위상으로 정해지므로, 제곱 적분을 줄이는 것은 $K$ 를 평균 $1$ 에 가깝게 고르는 것이다.

고차원 [Kähler 다양체](kahler-manifolds.md)에서도 스칼라 곡률의 적분은 Kähler 류와 Chern 류로 정해진다. 그런데 $\mathbb{CP}^2$ 를 한 점에서 부풀린 곡면에는 어느 Kähler 류에도 스칼라 곡률이 상수인 계량이 없다. 이런 곡면에서 제곱 적분을 가장 작게 하는 계량을 찾으면, 그 계량의 스칼라 곡률은 상수가 아니고 곡면을 돌리는 정칙 벡터장 방향으로만 변한다.

# 정의

## Calabi 범함수

$M$ 을 복소 $n$ 차원 콤팩트 Kähler 다양체, $\Omega$ 를 Kähler 류라 하자. $\omega\in\Omega$ 의 스칼라 곡률 $S(\omega)$ 는 $S\thinspace\omega^n=n\thinspace\mathrm{Ric}(\omega)\wedge\omega^{n-1}$ 로 정해지는 함수다. 다음 값을 $\omega$ 의 **Calabi 범함수(Calabi functional)** 라 한다.

$$
\mathrm{Cal}(\omega)=\int_MS(\omega)^2\thinspace\frac{\omega^n}{n!}
$$

$\Omega$ 안에서 $\mathrm{Cal}$ 의 임계점인 계량을 극값 Kähler 계량이라 한다.

## Euler–Lagrange 방정식

$\omega$ 가 극값일 필요충분조건은 다음 벡터장이 정칙이라는 것이다[^1].

$$
\mathrm{grad}^{1,0}S=\sum g^{j\bar k}\thinspace\frac{\partial S}{\partial\bar z_k}\thinspace\frac{\partial}{\partial z_j}
$$

합은 $j,k=1,\dots,n$ 에 걸치고, $g^{j\bar k}$ 는 계량 행렬의 역행렬 성분이다. $S$ 가 상수이면 이 벡터장은 $0$ 이므로 정칙이다. 스칼라 곡률이 상수인 계량을 **상수 스칼라 곡률 Kähler 계량(constant scalar curvature Kähler metric)**, 줄여서 cscK 계량이라 하고, cscK 계량은 극값 계량이다. [Kähler–Einstein 계량](kahler-einstein-metrics.md)은 Ricci 형식이 $\omega$ 의 상수배라 스칼라 곡률이 상수이므로 cscK 계량이다.

# 성질

## 하한과 cscK

$\int_MS\thinspace\omega^n=2\pi n\thinspace c_1(M)\cdot\Omega^{n-1}$ 은 $\Omega$ 와 $c_1(M)$ 만으로 정해진다. 이 값을 부피로 나눈 평균을 $\hat S$ 라 하면 Cauchy–Schwarz 부등식으로 다음 부등식이 성립한다.

$$
\mathrm{Cal}(\omega)\ \ge\ \hat S^2\thinspace\mathrm{Vol}(\Omega)
$$

등호는 $\omega$ 가 cscK 일 때만 성립한다. 직관 절의 구면 계산이 $n=1$ 인 경우다.

## Futaki 불변량

$S-\hat S=\Delta\psi$ 를 만족하는 함수 $\psi$ 를 잡고, 정칙 벡터장 $X$ 에 대해 다음 값을 둔다.

$$
F_\Omega(X)=\int_MX(\psi)\thinspace\omega^n
$$

이 값은 $\Omega$ 안에서 $\omega$ 를 바꿔도 같고, cscK 계량에서는 $\psi$ 가 상수라 $0$ 이다[^2]. $\Omega=2\pi c_1(M)$ 이면 Kähler–Einstein 계량 문서의 Futaki 불변량과 상수배만 다르다.

## Matsushima–Lichnerowicz 정리

Matsushima–Lichnerowicz 정리에 따르면, $\Omega$ 에 cscK 계량이 있을 때 $M$ 의 정칙 벡터장의 [Lie 대수](lie-algebras.md)는 환원 가능(reductive)하다[^2].

$\mathbb{CP}^2$ 를 한 점에서 부풀린 곡면의 정칙 벡터장의 Lie 대수는 환원 가능하지 않으므로, 어느 Kähler 류에도 cscK 계량이 없다. Calabi 는 이 곡면의 모든 Kähler 류에서 $\mathrm{U}(2)$ 대칭을 가진 극값 계량을 만들었다[^1]. 그 계량의 $\mathrm{grad}^{1,0}S$ 는 예외 곡선과 그 반대쪽 직선을 고정하고 곡면을 도는 벡터장이다.

## 유일성

Chen–Tian 과 Berman–Berndtsson 의 결과에 따르면, 한 Kähler 류 안의 극값 Kähler 계량은 정칙 벡터장이 생성하는 자기동형의 작용을 빼고 유일하다[^3].

## K-안정성과 견주기

Donaldson 은 $\mathrm{Cal}$ 의 하한이 시험 배치의 Donaldson–Futaki 불변량으로 주어진다는 것을 보였다[^4]. 극값 계량의 존재는 정칙 벡터장 방향을 뺀 상대 [K-안정성](k-stability.md)과 연결된다.

# 활용

- 토릭 곡면. 토릭 곡면에서는 극값 계량의 스칼라 곡률이 운동량 다각형 위의 아핀 함수다. Donaldson 은 토릭 곡면에서 cscK 계량의 존재를 다각형 위의 볼록 함수에 대한 부등식으로 판정했다.
- [Kähler–Ricci 솔리톤](kahler-ricci-solitons.md). [Fano 다양체](fano-varieties.md)에서 Kähler–Einstein 계량이 없을 때 쓰는 Kähler–Ricci 솔리톤은 극값 계량과 같은 이유로, 곧 정칙 벡터장의 방해를 흡수하려고 도입된다.

[^1]: E. Calabi, "Extremal Kähler metrics", *Seminar on Differential Geometry*, Annals of Mathematics Studies 102, Princeton University Press, 1982, 259–290.

[^2]: G. Székelyhidi, *An Introduction to Extremal Kähler Metrics*, Graduate Studies in Mathematics 152, American Mathematical Society, 2014, 3 장과 4 장.

[^3]: X. X. Chen, G. Tian, "Geometry of Kähler metrics and foliations by holomorphic discs", *Publications Mathématiques de l'IHÉS* 107 (2008), 1–107. 일반적인 경우는 R. Berman, B. Berndtsson, "Convexity of the K-energy on the space of Kähler metrics and uniqueness of extremal metrics", *Journal of the American Mathematical Society* 30 (2017), 1165–1196.

[^4]: S. K. Donaldson, "Lower bounds on the Calabi functional", *Journal of Differential Geometry* 70 (2005), 453–472.

# 연관 문서

## 선수지식

- [Kähler–Einstein 계량](kahler-einstein-metrics.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #complex_analysis
