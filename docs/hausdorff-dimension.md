# Hausdorff 차원

# 개요

**Hausdorff 차원(Hausdorff dimension)** 은 집합의 크기를 재는 척도의 지수다. [Cantor 집합](cantor-set.md)은 구간 $\lbrack 0,1\rbrack$ 에서 가운데 삼분의 일을 되풀이해 지운 집합이어서 길이는 $0$ 인데 점은 셀 수 없이 많아, 길이로도 개수로도 크기를 가를 수 없다. 작은 조각으로 덮고 조각 지름의 $s$ 제곱을 더한 값이 발산에서 $0$ 으로 바뀌는 $s$ 를 찾으면, Cantor 집합에는 $\log 2/\log 3$ 이 붙는다.

# 직관

Cantor 집합은 Lebesgue 측도(Lebesgue measure)가 $0$ 이고 셀 수 없이 많은 점을 가졌다. 측도는 그런 집합을 모두 $0$ 으로 보내므로 그들끼리의 크기를 가르지 못한다. 길이가 아닌 척도를 만들기 위해 한 변이 $1$ 인 정사각형을 한 변 $1/n$ 인 작은 정사각형 $n^2$ 개로 덮어 본다. 조각의 지름은 $\sqrt2/n$ 규모이므로 지름을 $s$ 제곱해 더한 값이 $s$ 에 따라 다르게 움직인다.

$$
\sum\_i(\mathrm{diam}\thinspace U\_i)^s\approx n^2\left(\frac{\sqrt2}{n}\right)^s \quad\text{에서}\quad s=1:\thinspace \to\infty,\quad s=2:\thinspace \to 2,\quad s=3:\thinspace \to 0
$$

지수를 키우면 합이 발산에서 유한을 거쳐 $0$ 으로 떨어지고 정사각형에서 그 전환점이 $2$ 다. Cantor 집합에 같은 계산을 한다. $n$ 단계에서 지름 $3^{-n}$ 인 조각이 $2^n$ 개이므로 합이 $2^n\cdot 3^{-ns}=(2\cdot 3^{-s})^n$ 이고, $2\cdot 3^{-s}$ 가 $1$ 보다 크면 발산하고 작으면 $0$ 으로 간다.

전환점은 $2\cdot 3^{-s}=1$ 을 푼 $s=\log 2/\log 3\approx 0.63$ 이다. 측도가 $0$ 인 집합에 $0$ 과 $1$ 사이의 값이 붙는다.

# 정의

$X$ 를 [거리 공간](metric-spaces.md), $E\subseteq X$, $s\ge 0$ 이라 한다. 지름이 $\delta$ 이하인 덮개로 $s$ 제곱 합의 하한을 잡는다.

$$
\mathcal H^s\_\delta(E)=\inf\Big\lbrace \sum\_{i=1}^\infty(\mathrm{diam}\thinspace U\_i)^s : E\subseteq\bigcup\_i U\_i,\thinspace \mathrm{diam}\thinspace U\_i\le\delta\Big\rbrace
$$

$\delta$ 가 작아지면 덮개의 선택이 줄어 하한이 커지므로 $\mathcal H^s\_\delta$ 는 $\delta$ 에 대해 단조다. 그 극한이 **$s$ 차원 Hausdorff 측도(s-dimensional Hausdorff measure)** 다.

$$
\mathcal H^s(E)=\lim\_{\delta\to 0}\mathcal H^s\_\delta(E)=\sup\_{\delta\gt 0}\mathcal H^s\_\delta(E)
$$

$\mathcal H^s$ 는 외측도(outer measure)이므로 [Carathéodory 확장정리](caratheodory-extension.md)로 가측 집합 위의 측도가 된다.

직관 절의 Cantor 집합 $C$ 는 $n$ 단계의 조각 $2^n$ 개가 지름 $3^{-n}$ 인 덮개이므로 $\mathcal H^s\_{3^{-n}}(C)\le(2\cdot 3^{-s})^n$ 이다. $s=\log 2/\log 3$ 이면 오른쪽이 $1$ 이어서 $\mathcal H^s(C)\le 1$ 이고, 더 큰 $s$ 에서는 오른쪽이 $0$ 으로 가서 $\mathcal H^s(C)=0$ 이다.

$E$ 의 **Hausdorff 차원** 은 $\mathcal H^s(E)=0$ 이 되는 $s$ 의 하한이다.

$$
\dim\_H E=\inf\lbrace s\ge 0:\mathcal H^s(E)=0\rbrace=\sup\lbrace s\ge 0:\mathcal H^s(E)=\infty\rbrace
$$

Cantor 집합은 위 계산으로 $\dim\_H C\le\log 2/\log 3$ 이다. 같은 $s$ 에서 $\mathcal H^s(C)\ge 1/2$ 가 증명되므로 $\dim\_H C=\log 2/\log 3$ 이다.[^1]

# 성질

## 지수에 따른 전환

$s\lt t$ 이고 $\mathcal H^s(E)\lt\infty$ 이면 $\mathcal H^t(E)=0$ 이다.

증명의 요지. 지름이 $\delta$ 이하인 덮개에서 $(\mathrm{diam}\thinspace U\_i)^t\le\delta^{t-s}(\mathrm{diam}\thinspace U\_i)^s$ 이므로 $\mathcal H^t\_\delta(E)\le\delta^{t-s}\mathcal H^s\_\delta(E)$ 다. 오른쪽이 $\delta\to 0$ 에서 $0$ 으로 가므로 결론이 나온다.

따라서 $s\mapsto\mathcal H^s(E)$ 는 $\dim\_H E$ 보다 작은 $s$ 에서 $\infty$, 큰 $s$ 에서 $0$ 이다. 임계값에서의 값은 $0$, 유한한 양수, $\infty$ 가 모두 가능하다.

## 거리 외측도

$\mathcal H^s$ 는 떨어진 두 집합에서 가법적이다. $\mathrm{dist}(A,B)\gt 0$ 이면 $\delta$ 를 그 거리보다 작게 잡아 덮개를 $A$ 쪽과 $B$ 쪽으로 가를 수 있으므로 $\mathcal H^s(A\cup B)=\mathcal H^s(A)+\mathcal H^s(B)$ 다. 이 성질을 가진 외측도를 거리 외측도(metric outer measure)라 하고, 거리 외측도에서는 Borel 집합이 모두 Carathéodory 가측이다.[^1]

## Lebesgue 측도와의 관계

$\mathbb R^n$ 에서 $\mathcal H^n$ 은 Lebesgue 측도의 상수배다. 상수는 단위공의 부피와 지름의 규격에서 나오고, 지름 대신 반지름을 쓰는 규격을 택하면 $1$ 이 된다. 따라서 $\dim\_H\mathbb R^n=n$ 이고 열린집합의 차원은 $n$ 이다. $n-1$ 차원 Hausdorff 측도가 초곡면의 면적을 재며 [등주부등식](isoperimetric-inequality.md)이 그 측도로 진술된다.

## 기본 성질

- 단조성. $E\subseteq F$ 이면 $\dim\_H E\le\dim\_H F$ 다.
- 가산 합집합. $\dim\_H\bigcup\_n E\_n=\sup\_n\dim\_H E\_n$ 이다. 가산 집합의 차원은 $0$ 이다.
- [Lipschitz 사상](lipschitz-maps.md). $f$ 가 Lipschitz 상수 $L$ 을 가지면 $\mathcal H^s(f(E))\le L^s\mathcal H^s(E)$ 이므로 $\dim\_H f(E)\le\dim\_H E$ 다. 양방향 Lipschitz 사상은 차원을 보존한다.
- 위상동형은 차원을 보존하지 않는다. Cantor 집합과 $\lbrace 0,1\rbrace^{\mathbb N}$ 의 다른 거리화가 다른 차원을 준다.

## 질량 분포 원리

**질량 분포 원리(mass distribution principle)**. $E$ 위의 유한 Borel 측도 $\mu$ 가 $\mu(E)\gt 0$ 이고, 상수 $c$ 와 $\delta\gt 0$ 이 있어 지름이 $\delta$ 이하인 모든 집합 $U$ 에 대해 $\mu(U)\le c\thinspace(\mathrm{diam}\thinspace U)^s$ 이면 $\mathcal H^s(E)\ge\mu(E)/c$ 다.[^1]

증명의 요지. $E$ 를 지름 $\delta$ 이하인 $U\_i$ 들로 덮으면 $\mu(E)\le\sum\_i\mu(U\_i)\le c\sum\_i(\mathrm{diam}\thinspace U\_i)^s$ 이고, 덮개에 대해 하한을 잡는다.

정의 절의 Cantor 집합 하한이 이것으로 나온다. $n$ 단계 구간 $2^n$ 개에 질량 $2^{-n}$ 씩 주는 측도를 $\mu$ 라 하고 $s=\log 2/\log 3$ 이라 한다. $n$ 단계 구간 사이의 틈은 길이가 $3^{-n}$ 이상이므로, 지름이 $3^{-n-1}$ 이상 $3^{-n}$ 미만인 집합 $U$ 는 $n$ 단계 구간을 많아야 하나 만난다. $3^s=2$ 이므로 다음이 성립하고, 질량 분포 원리에서 $\mathcal H^s(C)\ge 1/2$ 다.

$$
\mu(U)\le 2^{-n}=(3^{-n})^s\le(3\thinspace\mathrm{diam}\thinspace U)^s=2(\mathrm{diam}\thinspace U)^s
$$

## Frostman 보조정리

**Frostman 보조정리(Frostman's lemma)**. $E\subseteq\mathbb R^n$ 이 Borel 집합이고 $\mathcal H^s(E)\gt 0$ 이면, $E$ 의 콤팩트 부분집합에 받침을 둔 측도 $\mu$ 가 있어 $\mu(E)\gt 0$ 이고 모든 점 $x$ 와 $r\gt 0$ 에 대해 $\mu(B(x,r))\le r^s$ 다.[^3]

질량 분포 원리의 역이다. 둘을 합치면 $\dim\_H E$ 는 $\mu(B(x,r))\le r^s$ 를 만족하는 0 아닌 측도가 $E$ 위에 있는 $s$ 의 상한이다.

증명의 요지. $E$ 가 콤팩트이면 한 변 $2^{-k}$ 인 2진 정육면체 가운데 $E$ 와 만나는 것마다 질량 $2^{-ks}$ 를 준다. 한 단계 큰 정육면체부터 차례로, 질량이 한 변의 $s$ 제곱을 넘는 정육면체의 질량을 그 값까지 비례해 줄인다. $\mathcal H^s(E)\gt 0$ 이 줄인 뒤의 전체 질량에 $k$ 와 무관한 양의 하한을 주고, $k\to\infty$ 의 약극한이 $\mu$ 다. Borel 집합은 $\mathcal H^s$ 가 양수인 콤팩트 부분집합을 가지므로 콤팩트인 경우로 돌아간다.

같은 내용을 에너지로 적을 수 있다. 측도 $\mu$ 의 $s$ 에너지는 다음이다.

$$
I\_s(\mu)=\iint\frac{d\mu(x)\thinspace d\mu(y)}{\vert x-y\vert^s}
$$

$E$ 위의 0 아닌 측도가 $I\_s(\mu)\lt\infty$ 를 만족하면 $\dim\_H E\ge s$ 이고, $\dim\_H E\gt s$ 이면 그런 측도가 있다.[^3]

이 방법은 차원의 하한을 덮개 전체에 대한 하한 대신 측도 하나의 적분으로 보인다. 평면 집합을 거의 모든 방향의 직선에 사영해도 차원이 $\min(\dim\_H E,1)$ 로 유지된다는 Marstrand 사영 정리(Marstrand projection theorem)를 Kaufman 이 이 방법으로 증명했다.[^3]

## 자기유사 집합

$E$ 가 비율 $r\_1,\dots,r\_m$ 의 축소 닮음사상(contracting similarity) $m$ 개의 상의 합집합이고 그 상들이 거의 겹치지 않으면, 차원은 다음을 푼 $s$ 다.[^2]

$$
\sum\_{i=1}^m r\_i^s=1
$$

Cantor 집합은 $m=2$, $r\_i=1/3$ 이므로 $s=\log 2/\log 3$ 이다. [Koch 곡선](koch-curve.md)은 $m=4$, $r\_i=1/3$ 이므로 $\log 4/\log 3$ 이고, [Sierpiński 삼각형](sierpinski-triangle.md)은 $m=3$, $r\_i=1/2$ 이므로 $\log 3/\log 2$ 다. 거의 겹치지 않는다는 조건은 열린집합 조건(open set condition)으로 적는다.

## 상자 차원과의 비교

지름 $\delta$ 인 격자 상자로 덮는 데 필요한 개수 $N(\delta)$ 로 정의한 상자 차원(box dimension)은 $\lim\_{\delta\to 0}\log N(\delta)/\log(1/\delta)$ 다. 극한 대신 하극한을 쓴 것을 아래 상자 차원 $\underline{\dim}\_B E$ 라 한다. 늘 $\dim\_H E\le\underline{\dim}\_B E$ 이고, 열린집합 조건을 만족하는 자기유사 집합에서는 Hausdorff 차원과 상자 차원이 같다. 두 차원이 다른 예로 $\lbrace 1/n:n\in\mathbb N\rbrace$ 이 있고, Hausdorff 차원은 $0$ 이지만 상자 차원은 $1/2$ 다.

# 활용

## 자기유사 집합의 크기 비교

Lebesgue 측도가 모두 $0$ 인 집합들을 차원으로 가른다. Cantor 집합은 $\log 2/\log 3$, 평면의 Sierpiński 삼각형은 $\log 3/\log 2$ 이고, 가산 집합은 $0$ 이다. [강 측도 영집합](strong-measure-zero.md)과 달리 차원은 덮개의 길이를 미리 지정하지 않고 지수만으로 재는 척도다.

## 디오판토스 근사

나쁘게 근사되는 수(badly approximable number) 전체의 집합은 Lebesgue 측도가 $0$ 이면서 Hausdorff 차원이 $1$ 이다. [디오판토스 근사](diophantine-approximation.md)의 Jarník–Besicovitch 정리(Jarník–Besicovitch theorem)에 따르면 $\tau\gt 2$ 일 때 $\vert x-p/q\vert\lt q^{-\tau}$ 를 무한히 많은 유리수 $p/q$ 가 만족하는 $x$ 들의 집합은 차원이 $2/\tau$ 다. 모든 $\tau$ 에 대해 이 집합에 드는 Liouville 수(Liouville number) 전체의 집합은 차원이 $0$ 이다.

## 기하적 측도론의 면적

기하적 측도론(geometric measure theory)에서는 $k$ 차원 Hausdorff 측도가 $\mathbb R^n$ 안의 $k$ 차원 집합에 면적을 준다. Lipschitz 사상으로 매개화한 집합에서는 [면적공식](area-formula.md)이 그 값을 Jacobi 행렬식(Jacobian determinant)의 적분으로 계산한다. 곡면의 면적을 매개화 없이 정의할 수 있어 변분 문제의 해를 집합의 모임에서 찾을 수 있고, [극소곡면](minimal-surfaces.md)과 등주 문제의 현대적 서술이 이 측도를 쓴다.

## 동역학계의 불변집합

쌍곡(hyperbolic) 동역학계의 반발 집합(repeller)과 [Julia 집합](julia-set.md)의 차원이 계의 확장률로 계산된다. [Bowen 공식](bowen-formula.md)은 압력 함수(pressure function)가 $0$ 이 되는 지수로 차원을 준다.

[^1]: Kenneth Falconer, *Fractal Geometry: Mathematical Foundations and Applications*, 3rd ed., Wiley, 2014, 2장과 3장 (Hausdorff 측도와 차원의 정의, 거리 외측도의 Borel 가측성, 기본 성질).

[^2]: John E. Hutchinson, "Fractals and self similarity", *Indiana University Mathematics Journal* 30 (1981), 713–747. 열린집합 조건 아래 자기유사 집합의 차원 공식.

[^3]: Pertti Mattila, *Geometry of Sets and Measures in Euclidean Spaces*, Cambridge University Press, 1995, 8장 (Frostman 보조정리와 에너지에 의한 차원의 특징).

# 연관 문서

## 선수지식

- [Carathéodory 확장정리](caratheodory-extension.md)
- [Cantor 집합](cantor-set.md)

## 더 알아보기

- [면적공식](area-formula.md)
- [Kakeya 바늘 문제](kakeya-needle-problem.md)
- [Makarov 정리](makarov-theorem.md)
- [반복함수계](iterated-function-systems.md)
- [Bowen 공식](bowen-formula.md)

#measure_theory #analysis #topology
