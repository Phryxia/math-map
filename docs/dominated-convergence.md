# 지배 수렴 정리

# 개요

**지배 수렴 정리(dominated convergence theorem)** 는 함수열의 극한과 적분의 순서를 바꿔도 되는 조건을 주는 정리다. $[0,1]$ 위에서 구간 $(0,1/n\rbrack$ 에서만 값이 $n$ 이고 나머지에서 $0$ 인 함수 $f_n$ 은 점마다 $0$ 으로 가지만 적분은 늘 $1$ 이어서, 극한의 적분 $0$ 과 적분의 극한 $1$ 이 다르다. 지배 수렴 정리는 모든 $f_n$ 의 절댓값이 적분 가능한 함수 하나 아래에 있으면 두 값이 같음을 보인다.

# 직관

$(0,1]$ 에서 $f_n=n\thinspace\mathbf 1_{(0,1/n)}$ 을 보자. 각 점 $x$ 에서 $n$ 이 $1/x$ 를 넘으면 $f_n(x)=0$ 이므로 점마다 $0$ 으로 간다. 그런데 적분은 모든 $n$ 에서 $n\cdot(1/n)=1$ 이라 극한 함수의 적분 $0$ 과 다르다. 이 열은 증가하지 않으므로 [단조 수렴 정리](monotone-convergence.md)도 쓸 수 없다.

모든 $f_n$ 을 한꺼번에 덮는 함수는 $\sup_n f_n$ 이상이어야 한다. $\sup_n f_n(x)$ 는 $x\lt 1/n$ 을 만족하는 가장 큰 $n$ 의 값이라 $1/x-1$ 이상이고, 이 함수의 $(0,1]$ 적분은 무한대다. 같은 열을 높이 $1$ 에서 자른 $\min(f_n,1)=\mathbf 1_{(0,1/n)}$ 은 상수함수 $1$ 이 덮고, 적분 $1/n$ 이 극한 함수의 적분 $0$ 으로 간다. 적분 가능한 함수 하나가 열 전체를 덮으면 교환이 성립한다.

# 정의

## 진술

[측도](measure.md) 공간 $(X, \Sigma, \mu)$ 에서 [가측함수](measurable-functions.md)열 $f_1, f_2, \dots$ 가 거의 모든 점에서 $f$ 로 수렴한다고 하자. 적분 가능한 음이 아닌 함수 $G$ 가 있어, 모든 $n$ 에 대해 거의 모든 점에서 다음 부등식이 성립한다고 하자.

$$
\lvert f_n(x)\rvert\le G(x)
$$

그러면 $f$ 와 각 $f_n$ 이 적분 가능하고 다음 등식이 성립한다.

$$
\lim_{n\to\infty}\int_X f_n\thinspace d\mu=\int_X f\thinspace d\mu
$$

이때 $G$ 를 **지배함수(dominating function)** 라 한다. 직관 절의 $\min(f_n,1)=\mathbf 1_{(0,1/n)}$ 은 지배함수 $G=1$ 을 갖고 적분 $1/n$ 이 $0$ 으로 간다.

$f_n=n\thinspace\mathbf 1_{(0,1/n)}$ 은 $G\ge\sup_nf_n$ 인 $G$ 의 적분이 무한이므로 지배함수를 갖지 않는다. [복소수](complex-numbers.md)값 함수에는 실수부와 허수부에 나누어 적용한다.

# 성질

## 증명

거의 모든 점에서 $\lvert f \rvert \le G$ 이므로 $f$ 도 적분 가능하다. $G + f_n \ge 0$ 과 $G - f_n \ge 0$ 에 [Fatou 보조정리](fatou-lemma.md)를 적용하면 다음 두 부등식을 얻는다.

$$
\begin{gathered}
\int (G+f)\le\liminf\int(G+f_n)\cr
\int (G-f)\le\liminf\int(G-f_n)
\end{gathered}
$$

$\int G$ 가 유한하므로 양변에서 소거할 수 있고, 두 식에서 각각 다음 부등식을 얻는다.

$$
\begin{gathered}
\int f\le\liminf\int f_n\cr
\limsup\int f_n\le\int f
\end{gathered}
$$

상극한이 하극한 이하이므로 둘 다 $\int f$ 와 같고, 극한이 존재해 값이 $\int f$ 다. 소거 단계에서 $\int G \lt\infty$ 를 쓰므로 지배함수는 적분 가능해야 한다.

## L¹ 수렴

$\lvert f_n - f \rvert \to 0$ 이 거의 모든 점에서 성립하고 $\lvert f_n - f \rvert \le 2G$ 이므로 정리를 다시 적용하면 다음 등식을 얻는다.

$$
\lim_{n\to\infty}\int_X\lvert f_n-f\rvert\thinspace d\mu=0
$$

이것은 적분값의 수렴보다 강한 $L^1$ [노름](banach-spaces.md)으로 본 수렴이며, $L^1$ 의 [완비성](completeness.md) 증명과 근사 논증에서 쓴다.

## 지배 조건의 필요성

점별 수렴과 각 함수의 적분 가능성만으로는 부족하다. $(0,1]$ 의 $f_n=n\thinspace\mathbf 1_{(0,1/n)}$ 은 모든 점에서 $0$ 으로 수렴하지만 적분이 항상 $1$ 이고 적분 가능한 지배함수가 없다. 반대로 지배함수 없이 교환이 성립하는 경우도 있으므로 정리의 조건은 충분조건이다. 그때 쓰는 조건이 [균등적분가능성](uniform-integrability.md)이고, 지배함수가 있으면 균등적분가능하므로 조건이 더 약하다.

$\lbrack 0,1\rbrack$ 에서 $\lvert \sin(nx)/(1+nx^2) \rvert \le 1$ 은 지배되어 적분이 $0$ 으로 가고, 좁아지며 높아지는 봉우리는 적분이 $1$ 에 머문다.

## 따름정리

- 유계 수렴 정리(bounded convergence theorem). $\mu(X) \lt\infty$ 이고 $\lvert f_n \rvert \le M$ 이면 상수함수 $M$ 이 지배함수다. 확률공간의 유계 [확률변수](random-variables.md)열에 바로 쓴다.
- 급수의 교환. $\lvert g_n\rvert$ 의 적분을 모두 더한 값이 유한하면, 급수의 적분과 적분의 급수가 같다. 부분합이 적분 가능한 함수 $\lvert g_1\rvert+\lvert g_2\rvert+\cdots$ 에 지배되므로 정리를 적용할 수 있고, 부호가 섞인 급수에서 쓴다.
- 적분 기호 아래 미분. $\lvert \partial f/\partial t\thinspace(x,t) \rvert \le G(x)$ 이면 다음 등식이 성립한다.

$$
\frac{d}{dt}\int_X f(x,t)\thinspace d\mu=\int_X\frac{\partial f}{\partial t}(x,t)\thinspace d\mu
$$

미분몫이 [평균값 정리](mean-value-theorem.md)로 도함수에 지배된다. [적률생성함수](moment-generating-function.md)의 미분, [최대가능도 추정](maximum-likelihood.md)의 점수함수 계산이 이 형태다.

## 흔한 오용

지배함수는 $n$ 에 의존하지 않아야 한다. $\lvert f_n \rvert \le G_n$ 처럼 $n$ 마다 다른 상계를 잡으면 정리가 적용되지 않고, $\int G_n$ 이 유계라는 것으로도 부족하다. 하나의 $G$ 가 모든 $n$ 을 동시에 덮어야 한다.

# 활용

- 매개변수에 의존하는 적분의 연속성과 미분가능성을 보일 때 쓴다. [Fourier 변환](fourier-transform.md)의 연속성, [특성함수](characteristic-functions.md)의 미분, [Laplace 변환](laplace-transform.md)의 해석성을 이 정리로 얻는다.
- 확률변수열의 기댓값과 극한을 교환할 때, Monte Carlo 추정량의 수렴을 정당화할 때 쓴다. 유계 [연속함수](continuity.md)의 기댓값 수렴으로 약수렴을 정의하는 것도 유계 수렴 정리가 배경이다.
- $L^1$ 안의 조밀성 주장은 근사열을 만들고 이 정리로 수렴을 확인해 증명한다. 단순함수, 계단함수, 연속함수, 매끄러운 함수의 조밀성을 그렇게 얻고, 그 조밀성을 Fourier 해석과 편미분방정식의 약해 이론에서 쓴다[^1].

[^1]: Terence Tao, *An Introduction to Measure Theory*, Theorem 1.4.49 와 이어지는 L¹ 수렴 연습문제. 지배 수렴 정리의 진술, 증명과 따름정리. https://terrytao.files.wordpress.com/2011/01/measure-book.pdf

# 연관 문서

## 선수지식

- [Fatou 보조정리](fatou-lemma.md)

## 더 알아보기

- [균등적분가능성](uniform-integrability.md)

#measure_theory #analysis #probability #theorem
