# Hilbert 의 열아홉째 문제

# 개요

**Hilbert 의 열아홉째 문제(Hilbert's nineteenth problem)** 는 볼록한 적분량을 최소로 하는 함수가 언제나 매끄러운지를 묻는 문제다. 철사 틀에 비누막을 걸면 막은 넓이가 가장 작은 모양을 찾아가고, 그 모양은 매끄러운 곡면으로 보인다. 최소점을 수학적으로 찾는 방법은 미분이 제곱적분 가능하다는 것만 보장하므로 매끄러움은 따로 증명해야 하고, De Giorgi 와 Nash 가 1957 년과 1958 년에 그 증명을 완성했다.

# 직관

평면 영역 $\Omega$ 의 경계에서 높이가 정해진 함수 $u$ 가운데 그래프의 넓이를 최소로 하는 것을 찾는다. 넓이는 다음 적분이다.

$$
\mathcal F(u)=\int\_\Omega\sqrt{1+\vert\nabla u\vert^2}\thinspace dx
$$

[변분법의 직접법](direct-method.md)으로 최소점을 찾으면 최소점은 [Sobolev 공간](sobolev-spaces.md) $H^1(\Omega)$ 에 있다. 이 공간의 함수는 미분이 제곱적분 가능할 뿐이고 꺾이거나 끊긴 점이 있을 수 있다.

최소점은 [변분법](calculus-of-variations.md)의 Euler–Lagrange 방정식(Euler–Lagrange equation)을 약하게 만족한다. 이 방정식을 전개하면 2계 방정식이고, $u$ 의 2계 도함수 앞에 붙는 계수가 $\nabla u$ 의 함수다. [Schauder 추정](schauder-estimates.md)은 계수가 Hölder 연속이면 해가 매끄럽다고 준다. 그런데 계수가 Hölder 연속이려면 $\nabla u$ 가 Hölder 연속이어야 하고, 이는 처음 보이려던 결론과 같다.

이 순환을 끊으려면 계수에 연속성을 전혀 요구하지 않고 해의 Hölder 연속성을 주는 정리가 있어야 한다. 그 정리가 [De Giorgi–Nash–Moser 정리](de-giorgi-nash-moser.md)다. $\nabla u$ 의 각 성분이 측정가능 계수의 방정식을 만족하므로 이 정리가 $\nabla u$ 의 Hölder 연속성을 주고, 그 뒤로는 Schauder 추정을 되풀이해 $u$ 가 매끄럽다는 것이 나온다.

# 정의

$\Omega\subset\mathbb R^n$ 을 유계 열린집합, $L:\mathbb R^n\to\mathbb R$ 을 매끄러운 함수라 하자. 상수 $0\lt\lambda\le\Lambda$ 가 있어 모든 $p,\xi\in\mathbb R^n$ 에서 다음이 성립하면 $L$ 을 **균등 볼록(uniformly convex)** 이라 한다.

$$
\lambda\vert\xi\vert^2\le\sum\_{i,j}\partial_i\partial_jL(p)\thinspace\xi_i\xi_j\le\Lambda\vert\xi\vert^2
$$

$u\in H^1(\Omega)$ 가 같은 경계값을 갖는 모든 $v\in H^1(\Omega)$ 에서 다음을 만족하면 $u$ 를 **최소점(minimizer)** 이라 한다.

$$
\int\_\Omega L(\nabla u)\thinspace dx\le\int\_\Omega L(\nabla v)\thinspace dx
$$

Hilbert 는 1900 년에 $L$ 이 해석적이고 균등 볼록이면 최소점이 해석적인지를 물었다.[^1] 직관 절의 넓이 $L(p)=\sqrt{1+\vert p\vert^2}$ 은 $\vert p\vert$ 가 커지면 $\lambda$ 가 $0$ 으로 가므로 균등 볼록이 아니고, $\nabla u$ 가 유계인 최소점에서만 균등 볼록 조건이 성립한다. $L(p)=\vert p\vert^2/2$ 는 균등 볼록이고 최소점은 조화함수다.

# 성질

## 정칙성 정리

$L$ 이 매끄럽고 균등 볼록이면 최소점 $u$ 는 $\Omega$ 안에서 $C^\infty$ 이다. $L$ 이 해석적이면 $u$ 도 해석적이다.

증명의 요지. 최소점은 모든 $\varphi\in C_c^\infty(\Omega)$ 에서 다음을 만족한다.

$$
\int\_\Omega\sum_i\partial_iL(\nabla u)\thinspace\partial_i\varphi\thinspace dx=0
$$

차분몫으로 $w=\partial_ku\in H^1\_{\mathrm{loc}}(\Omega)$ 임을 보이고 위 식을 $x_k$ 로 미분하면, $w$ 는 계수 $a^{ij}(x)=\partial_i\partial_jL(\nabla u(x))$ 를 가진 발산형 방정식의 약한 해다. 균등 볼록성으로 이 계수는 유계 측정가능이고 타원성 상수가 $\lambda,\Lambda$ 이므로, De Giorgi–Nash–Moser 정리로 $w$ 는 Hölder 연속이다.

그러면 $\nabla u$ 가 Hölder 연속이고 $a^{ij}$ 도 Hölder 연속이다. Schauder 추정으로 $w\in C^{1,\alpha}$, 곧 $u\in C^{2,\alpha}$ 이다. 이를 되풀이하면 $u\in C^{k,\alpha}$ 가 모든 $k$ 에서 성립한다. 해석성은 Morrey 가 해석적 비선형 타원형 방정식의 매끄러운 해가 해석적임을 보여 해결했다.[^2]

## 첫 정칙성 단계

1930 년대까지 최소점이 $C^{1,\alpha}$ 이면 해석적이라는 것이 알려져 있었다. 남은 것은 $H^1$ 에서 $C^{1,\alpha}$ 로 가는 단계이고, 측정가능 계수의 방정식에 대한 Hölder 연속성이 그것이다. De Giorgi 가 1957 년에, Nash 가 1958 년에 독립적으로 증명했다.[^3][^4]

## 벡터값 함수

$u$ 가 $\mathbb R^m$ 값($m\ge 2$)이면 정칙성 정리가 성립하지 않는다. De Giorgi 는 $n=m\ge 3$ 에서 유계 측정가능 계수의 선형 타원형 연립방정식이 유계가 아닌 해 $u(x)=x\vert x\vert^{-\gamma}$ 를 갖는 예를 만들었다.[^5] 그래서 증명의 둘째 단계가 연립방정식으로 넘어가지 않는다. 벡터값 최소점에 대해 알려진 것은 측도 $0$ 인 닫힌 집합 밖에서 매끄럽다는 부분 정칙성이다.[^6]

# 활용

- [극소곡면](minimal-surfaces.md) 방정식. 그래프로 된 극소곡면에서 기울기의 유계성을 먼저 보이면 넓이 적분이 균등 볼록이 되어 이 정리로 곡면이 해석적이다.
- 비선형 탄성(nonlinear elasticity)과 조화사상(harmonic map). 변형이나 사상이 벡터값이라 정칙성 정리 대신 부분 정칙성 이론을 쓴다. 벡터값 절의 반례가 이 구분의 근거다.
- 정칙성 증명의 순서. 약한 해에서 출발해 측정가능 계수의 정리로 첫 정칙성을 얻고, 그 정칙성으로 계수를 매끄럽게 만든 뒤 Schauder 추정을 되풀이하는 순서가 비선형 타원형 방정식의 정칙성 증명에서 되풀이된다.

[^1]: David Hilbert, "Mathematische Probleme", *Nachrichten von der Gesellschaft der Wissenschaften zu Göttingen* (1900), 253–297.
[^2]: Charles B. Morrey, "On the analyticity of the solutions of analytic non-linear elliptic systems of partial differential equations", *American Journal of Mathematics* 80 (1958), 198–218.
[^3]: Ennio De Giorgi, "Sulla differenziabilità e l'analiticità delle estremali degli integrali multipli regolari", *Memorie della Accademia delle Scienze di Torino* 3 (1957), 25–43.
[^4]: John Nash, "Continuity of solutions of parabolic and elliptic equations", *American Journal of Mathematics* 80 (1958), 931–954.
[^5]: Ennio De Giorgi, "Un esempio di estremali discontinue per un problema variazionale di tipo ellittico", *Bollettino dell'Unione Matematica Italiana* (4) 1 (1968), 135–137.
[^6]: Mariano Giaquinta, *Multiple Integrals in the Calculus of Variations and Nonlinear Elliptic Systems*, Princeton University Press, 1983.

# 연관 문서

## 선수지식

- [변분법](calculus-of-variations.md)
- [De Giorgi–Nash–Moser 정리](de-giorgi-nash-moser.md)
- [Schauder 추정](schauder-estimates.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #functional_analysis
