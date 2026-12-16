# Pesin 엔트로피 공식

# 개요

**Pesin 엔트로피 공식(Pesin entropy formula)** 은 매끄러운 계가 걸음마다 만들어 내는 정보의 양이, 가까운 두 궤도 사이의 거리가 걸음마다 늘어나는 비율의 로그와 같다는 정리다. 정사각형 위의 점을 한 방향으로 $2.6$ 배 늘이고 다른 방향으로 그만큼 줄이는 사상을 되풀이하면, $n$ 걸음 뒤의 위치를 같은 정밀도로 알기 위해 처음 위치를 $2.6^n$ 배 정밀하게 알아야 한다. 이 공식은 그 정밀도의 증가율로 엔트로피를 계산한다.

# 직관

[Arnold 고양이 사상](arnold-cat-map.md)은 고윳값이 $\varphi^2=(3+\sqrt5)/2\approx 2.62$ 와 $\varphi^{-2}$ 인 행렬로 점을 옮긴다. 한 변이 $\delta$ 인 작은 정사각형은 $n$ 걸음 뒤 길이 $\delta\varphi^{2n}$, 폭 $\delta\varphi^{-2n}$ 인 띠가 된다.

$n$ 걸음 동안 매 걸음의 위치를 정밀도 $\delta$ 로 구별하려면, 처음 위치를 늘어나는 방향으로 $\delta\varphi^{-2n}$ 까지 알아야 한다. 줄어드는 방향은 처음 정밀도 $\delta$ 로 충분하다. 그래서 구별되는 처음 상태의 수가 $\varphi^{2n}$ 정도이고, 걸음당 정보량은 $\log\varphi^2$ 다.

이 값은 [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md) 문서의 표에 적힌 고양이 사상의 엔트로피 $\log\bigl((3+\sqrt5)/2\bigr)$ 와 같다. 늘어나는 방향의 증가율만 엔트로피에 들어가고 줄어드는 방향은 들어가지 않는다.

# 정의

$M$ 을 콤팩트 Riemann 다양체, $f:M\to M$ 을 미분동형사상(diffeomorphism), $\mu$ 를 $f$ 의 불변 확률측도라 한다. [Oseledets 곱셈 에르고딕 정리](oseledets-theorem.md)를 $A(x)=Df(x)$ 에 적용하면 거의 모든 $x$ 에서 Lyapunov 지수(Lyapunov exponent) $\lambda_1(x)\gt\dots\gt\lambda_k(x)$ 와 각 지수의 중복도 $m_i(x)$ 가 정해진다.

양의 지수를 중복도와 함께 더한 값을 다음 기호로 쓴다. 합은 모든 $i$ 에 걸친다.

$$
\Lambda^+(x)=\sum m_i(x)\max(\lambda_i(x),0)
$$

직관 절의 고양이 사상에서는 모든 점에서 지수가 $\log\varphi^2$ 와 $-\log\varphi^2$ 이므로 $\Lambda^+=\log\varphi^2$ 다.

# 성질

## Ruelle 부등식

$f$ 가 $C^1$ 미분동형사상이면 모든 불변 확률측도 $\mu$ 에서 다음 부등식이 성립한다[^1].

$$
h_\mu(f)\le\int_M\Lambda^+\thinspace d\mu
$$

증명은 $M$ 을 한 변이 $\delta$ 인 작은 조각들로 나누는 데서 시작한다. $f^n$ 은 한 조각을 늘어나는 방향으로 $e^{n\Lambda^+}$ 배 정도 늘리므로, 그 상은 조각 $e^{n\Lambda^+}$ 개 정도와 만난다. $n$ 걸음의 관측 기록이 가질 수 있는 경우의 수가 이것으로 위에서 막혀 엔트로피의 상한이 된다.

## Pesin 공식

$f$ 가 $C^{1+\alpha}$ 미분동형사상이고 $\mu$ 가 $M$ 의 부피에 대해 절대연속이면 다음 등식이 성립한다[^2].

$$
h_\mu(f)=\int_M\Lambda^+\thinspace d\mu
$$

고양이 사상과 넓이 측도가 이 경우다. 부피에 절대연속인 측도는 늘어나는 방향을 따라 고르게 퍼져 있어서, Ruelle 부등식의 증명에서 늘어난 상이 만나는 조각들이 모두 실제로 관측된다.

## 등호가 깨지는 측도

고양이 사상의 고정점 $(0,0)$ 에 몰린 점측도 $\delta_{(0,0)}$ 를 잡는다. 궤도가 한 점뿐이므로 엔트로피는 $0$ 이지만, 그 점의 지수는 여전히 $\log\varphi^2$ 다. 따라서 Ruelle 부등식은 등호 없이 $0\lt\log\varphi^2$ 로 성립한다.

Ledrappier 와 Young 은 등호가 성립하는 것이, $\mu$ 를 늘어나는 방향의 곡선(불안정 다양체)으로 쪼갠 조건부 측도가 그 곡선 위의 길이에 대해 절대연속인 것과 동치임을 증명했다[^3]. 이런 측도를 SRB 측도(Sinai–Ruelle–Bowen measure)라 한다.

# 활용

- 엔트로피의 계산. 분할을 골라 세분을 세는 대신 도함수의 증가율로 엔트로피를 계산한다. 음의 곡률 곡면 위의 측지선 흐름이나 당구 계에서 엔트로피를 Lyapunov 지수의 적분으로 적는다.
- 혼돈의 판정. 부피를 보존하는 매끄러운 계에서 양의 엔트로피는 양의 Lyapunov 지수가 양의 측도 위에 있는 것과 같다. [제빵사 사상](bakers-map.md)에서 엔트로피 $\log 2$ 와 늘어나는 방향의 지수 $\log 2$ 가 같은 것도 같은 꼴이다.

[^1]: D. Ruelle, "An inequality for the entropy of differentiable maps", Bol. Soc. Brasil. Mat. 9 (1978), 83–87.
[^2]: Ya. B. Pesin, "Characteristic Lyapunov exponents and smooth ergodic theory", Russian Math. Surveys 32 (1977), 55–114.
[^3]: F. Ledrappier, L.-S. Young, "The metric entropy of diffeomorphisms. Part I", Ann. of Math. 122 (1985), 509–539.

# 연관 문서

## 선수지식

- [Oseledets 곱셈 에르고딕 정리](oseledets-theorem.md)
- [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #differential_geometry #information_theory
