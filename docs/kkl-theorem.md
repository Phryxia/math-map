# Kahn–Kalai–Linial 정리

# 개요

**Kahn–Kalai–Linial 정리(Kahn–Kalai–Linial theorem)** 는 공정한 투표 규칙에는 결과에 큰 영향을 주는 사람이 반드시 있다는 정리다. $n$ 명이 각자 $\pm 1$ 을 내서 공정한 동전 하나를 정할 때, 다수결에서는 한 사람이 결과를 뒤집을 확률이 $1/\sqrt n$ 정도이고, 규칙을 바꿔 이 확률을 얼마나 작게 만들 수 있는지가 문제다. 이 정리는 결과가 반반에 가까운 규칙이라면 어떤 사람의 영향력은 $\log n/n$ 규모 이상임을 보인다.

# 직관

$n$ 명이 각자 $\pm 1$ 을 내고 그 결과로 공정한 동전 하나를 정하는 규칙 $f$ 를 만든다. 한 사람이 자기 표를 바꿔 결과를 뒤집을 수 있는 확률을 그 사람의 영향력이라 한다. 영향력이 큰 사람이 있으면 그 사람이 결과를 조종할 수 있으므로 모든 사람의 영향력을 작게 하고 싶다.

다수결에서 한 사람이 결과를 뒤집으려면 나머지 $n-1$ 명이 정확히 반반으로 갈려야 하고, 그 확률은 $\sqrt{2/(\pi n)}$ 정도다. 모든 사람의 영향력이 $1/\sqrt n$ 규모이고 독재자의 $1$ 보다 훨씬 작다.

영향력을 다 더하면 적어도 $1$ 이다. 그래서 $n$ 명이 똑같이 나누면 한 사람당 $1/n$ 까지 내려갈 수 있을 것 같다. Kahn–Kalai–Linial 정리는 $1/n$ 에 도달할 수 없고 어떤 규칙이든 영향력이 $\log n/n$ 규모 이상인 사람이 있다고 진술한다.

# 정의

$f\colon\lbrace -1,1\rbrace^n\to\lbrace -1,1\rbrace$ 를 [균등분포](uniform-distribution.md) 위의 부울 함수라 하자. [부울 함수의 Fourier 해석](boolean-fourier.md)에 따라 $f$ 는 단항식 $x_S$ 의 일차결합으로 쓴다. $x_S$ 는 $S$ 에 든 좌표 $x_i$ 를 모두 곱한 것이고, 그 계수를 $\hat f(S)$ 로, $S$ 의 크기 $\lvert S\rvert$ 를 그 항의 차수(degree)로 부른다. 합은 $\lbrace 1,\dots,n\rbrace$ 의 모든 부분집합 $S$ 에 걸친다.

$$
f(x)=\sum\hat f(S)\thinspace x_S
$$

$x^{\oplus i}$ 는 $x$ 의 $i$ 번째 좌표를 뒤집은 것이다. 좌표 $i$ 의 **영향력(influence)** $I_i(f)$ 는 $x$ 를 균등하게 골랐을 때 $f(x)\ne f(x^{\oplus i})$ 일 확률이다. Fourier 계수로 쓰면 $i$ 를 원소로 갖는 모든 $S$ 에 걸쳐 더한 다음 식이다.

$$
I_i(f)=\sum\hat f(S)^2
$$

모든 좌표의 영향력을 더한 것을 **총 영향력(total influence)** $I(f)$ 라 한다. 각 $\hat f(S)^2$ 은 $S$ 의 원소 수만큼 세어지므로, 모든 $S$ 에 걸친 합으로 다음 식이다.

$$
I(f)=\sum\lvert S\rvert\thinspace\hat f(S)^2
$$

분산 $\mathrm{Var}(f)$ 는 빈 집합을 뺀 모든 $S$ 에 걸친 $\hat f(S)^2$ 의 합이므로 $\mathrm{Var}(f)\le I(f)$ 이다. 이 부등식을 초입방체(hypercube)의 [Poincaré 부등식](poincare-inequality.md)이라 한다.

독재자 함수 $f(x)=x_1$ 은 $I_1(f)=1$ 이고 나머지 영향력이 $0$ 이어서 $I(f)=1$ 이다. 세 사람의 다수결에서 한 사람이 결과를 뒤집는 것은 나머지 둘이 갈릴 때이므로 각 영향력이 $1/2$ 이고 총 영향력은 $3/2$ 이다. 두 함수 모두 분산이 $1$ 이다.

# 성질

## 정리의 진술

J. Kahn, G. Kalai, N. Linial 은 1988 년에 다음 정리를 증명했다. $n$ 과 $f$ 에 무관한 상수 $c\gt 0$ 이 있어 모든 $f$ 에 대해 다음 부등식이 성립한다[^1].

$$
\max_i I_i(f)\ge c\thinspace\mathrm{Var}(f)\thinspace\frac{\log n}{n}
$$

## 초축약성을 쓴 증명

$\delta=\max_i I_i(f)$ 로 두고 $I(f)$ 의 크기로 경우를 나눈다.

$I(f)\ge c'\mathrm{Var}(f)\log n$ 이면 $\delta\ge I(f)/n$ 에서 바로 끝난다.

$I(f)\lt c'\mathrm{Var}(f)\log n$ 이면 $k=2I(f)/\mathrm{Var}(f)$ 로 둔다. 차수가 $k$ 보다 큰 항의 $\hat f(S)^2$ 을 모두 더한 Fourier 무게(Fourier weight)는 $I(f)/k=\mathrm{Var}(f)/2$ 이하다. 그래서 분산의 절반 이상이 차수 $1$ 부터 $k$ 까지의 항에 모여 있다.

좌표 $i$ 방향의 미분(derivative) $D_if$ 는 $f$ 의 전개에서 $i$ 를 원소로 갖는 항만 남기고 각 $x_S$ 에서 $x_i$ 를 지운 함수다. $D_if$ 의 값은 $-1,0,1$ 이고 $0$ 이 아닐 확률이 $I_i(f)$ 다. 잡음 연산자(noise operator) $T_\rho$ 의 [초축약성](hypercontractivity.md)은 다음 부등식이다.

$$
\Vert T_\rho g\Vert_2\le\Vert g\Vert_{1+\rho^2}
$$

$\rho=1/\sqrt3$ 으로 두고 $g=D_if$ 에 적용한 뒤 $i$ 에 대해 더한다. 왼쪽 합은 모든 $S$ 에, 가운데 합은 모든 좌표 $i$ 에 걸친다. 그러면 다음 부등식을 얻는다.

$$
\sum\lvert S\rvert\thinspace 3^{1-\lvert S\rvert}\hat f(S)^2\le\sum I_i(f)^{3/2}\le\delta^{1/2}\thinspace I(f)
$$

왼쪽은 차수 $1$ 부터 $k$ 까지의 항만 세어도 $3^{-k}\mathrm{Var}(f)/2$ 이상이다. 따라서 다음 부등식이 성립한다.

$$
\delta\ge 9^{-k}\left(\frac{\mathrm{Var}(f)}{2I(f)}\right)^2
$$

$c'$ 을 작게 잡으면 $9^{-k}\ge n^{-1/2}$ 이므로 $\delta\ge n^{-1/2}(2c'\log n)^{-2}$ 이고 $n$ 이 크면 이 값이 $\log n/n$ 을 넘는다.

## Tribes 함수

$\log n/n$ 규모는 줄일 수 없다. 좌표 $n$ 개를 크기 $w$ 의 묶음으로 나누고, 어느 묶음의 좌표가 전부 $-1$ 이면 $-1$ 을, 아니면 $1$ 을 내는 함수를 Tribes 함수(tribes function)라 한다. $w\approx\log_2 n-\log_2\log_2 n$ 으로 잡으면 $f=-1$ 일 확률이 $1/2$ 에 가깝고 모든 좌표의 영향력이 $\Theta(\log n/n)$ 이다[^2].

## Friedgut 정리

[Friedgut junta 정리](friedgut-junta-theorem.md)는 $I(f)\le K$ 이면 $f$ 가 좌표 $2^{O(K/\varepsilon)}$ 개에만 의존하는 함수와 확률 $\varepsilon$ 이하로만 다르다는 정리다[^3]. 증명은 위와 같이 초축약성을 미분에 적용하고, 영향력이 작은 좌표를 버린 함수가 $f$ 에 가깝다는 것을 보인다.

# 활용

- 공동 동전 던지기(collective coin flipping). 여러 사람이 공정한 동전 하나를 정할 때 사람 $O(n/\log n)$ 명이 결탁(coalition)하면 결과를 거의 확실하게 정할 수 있다. 영향력이 큰 좌표를 하나씩 고정하는 과정을 되풀이하면 이 결탁을 만들 수 있다.
- 문턱 현상(threshold phenomenon). 단조 그래프 성질(monotone graph property)의 확률이 $p$ 에 따라 $0$ 에서 $1$ 로 바뀌는 구간의 폭이 $O(1/\log n)$ 이하다. 대칭성 때문에 모든 좌표의 영향력이 같으므로 편향 측도(biased measure)로 넓힌 이 정리가 총 영향력을 $\log n$ 배로 키운다. Margulis–Russo 공식(Margulis–Russo formula)에 따르면 확률의 도함수가 총 영향력이므로 구간이 좁아진다. [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md)의 문턱이 이 꼴이다[^4].
- [유일게임 추측과 2-to-2 정리](unique-games.md). 근사 불가능성 증명에서 영향력이 큰 좌표를 해독에 쓰는 단계가 이 정리와 Friedgut 정리를 쓴다.

[^1]: J. Kahn, G. Kalai, N. Linial, The influence of variables on Boolean functions, *Proc. 29th Annual Symposium on Foundations of Computer Science* (1988), 68–80.
[^2]: R. O'Donnell, *Analysis of Boolean Functions*, Cambridge University Press (2014), 4장(Tribes)과 9장(정리의 증명).
[^3]: E. Friedgut, Boolean functions with low average sensitivity depend on few coordinates, *Combinatorica* **18** (1998), 27–35.
[^4]: E. Friedgut, G. Kalai, Every monotone graph property has a sharp threshold, *Proc. Amer. Math. Soc.* **124** (1996), 2993–3002.

# 연관 문서

## 선수지식

- [부울 함수의 Fourier 해석](boolean-fourier.md)
- [초축약성](hypercontractivity.md)

## 더 알아보기

- [Friedgut junta 정리](friedgut-junta-theorem.md)

#combinatorics #complexity #probability #analysis
