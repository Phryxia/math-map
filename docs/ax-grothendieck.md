# Ax–Grothendieck 정리

# 개요

**Ax–Grothendieck 정리(Ax–Grothendieck theorem)** 는 복소 아핀 공간(affine space) $\mathbb C^n$ 에서 자기 자신으로 가는 다항식 사상이 단사(injective)이면 전사(surjective)라는 정리다. $\mathbb C^n$ 은 무한집합이라 유한집합에서 단사이면 전사라는 [비둘기집 원리](pigeonhole-principle.md)를 직접 쓸 수 없다. 증명은 같은 진술을 유한체에서 확인한 뒤, 충분히 큰 모든 특성(characteristic) $p$ 의 대수적 닫힌 체에서 참인 1차 문장은 특성 $0$ 에서도 참이라는 [모형론](model-theory.md)의 정리로 [복소수](complex-numbers.md)까지 옮긴다.

# 직관

$f:\mathbb C\to\mathbb C$ 가 $f(z)=z^2$ 이면 $f(1)=f(-1)$ 이므로 단사가 아니다. 한 변수에서 단사인 다항식은 $az+b$ ($a\neq 0$) 꼴뿐이고 이들은 전사다. 차수가 $d\ge 2$ 인 다항식 $f$ 가 단사가 아님은 이렇게 보인다. 도함수 $f'$ 의 근은 많아야 $d-1$ 개이므로, 그 근들에서의 $f$ 의 값이 아닌 $c$ 를 고를 수 있다. [대수학의 기본정리](fundamental-theorem-of-algebra.md)로 $f(z)=c$ 는 중복을 세어 $d$ 개의 근을 갖고, 그 근에서 $f'\ne 0$ 이므로 근이 모두 서로 다르다. 상수 다항식도 단사가 아니다.

변수가 여럿이면 차수만으로 단사 여부를 가를 수 없다. $(x,y)\mapsto(x,y+x^2)$ 은 차수가 $2$ 인데 단사이고, 역사상 $(x,y)\mapsto(x,y-x^2)$ 이 있으므로 전사다. 반면 소수의 거듭제곱 $q$ 에 대해 원소가 $q$ 개인 [유한체](finite-fields.md) $\mathbb F_q$ 위에서는 $\mathbb F_q^n$ 이 유한집합이므로 단사인 다항식 사상은 전사다. $\mathbb F_5$ 에서 $x\mapsto x^3$ 은 $0,1,2,3,4$ 를 $0,1,3,2,4$ 로 보내는 단사이고, 따라서 전사다.

$\mathbb C^n$ 은 무한집합이라 이 셈을 그대로 쓸 수 없다. 그런데 차수와 변수의 개수를 고정하면 "단사이면 전사다" 는 계수를 한정사(quantifier)로 묶은 문장 하나로 적힌다. 이 문장이 $\mathbb F_p$ 의 대수적 폐포에서 참이고 모든 소수 $p$ 에서 그렇다면, 모형론의 논법으로 특성 $0$ 인 $\mathbb C$ 에서도 참이다.

# 정의

체 $k$ 위의 **다항식 사상(polynomial map)** $f:k^n\to k^n$ 은 성분이 $k\lbrack x_1,\dots,x_n\rbrack$ 의 원소인 사상

$$
f(x_1,\dots,x_n)=\bigl(f_1(x_1,\dots,x_n),\dots,f_n(x_1,\dots,x_n)\bigr)
$$

이다. 직관 절의 $(x,y)\mapsto(x,y+x^2)$ 은 성분 $f_1=x$, $f_2=y+x^2$ 의 차수가 $2$ 이하인 다항식 사상이다.

상수가 아닌 모든 다항식이 근을 갖는 체를 대수적 닫힌 체(algebraically closed field, ACF)라 한다. $\mathrm{ACF}\_p$ 는 특성 $p$ 인 대수적 닫힌 체의 [1차 논리](first-order-logic.md) 이론이다. $p$ 는 $0$ 또는 소수다. $\mathbb C$ 는 $\mathrm{ACF}\_0$ 의 모형이고, $\mathbb F_p$ 의 [대수적 폐포](algebraic-closure.md) $\overline{\mathbb F_p}$ 는 $\mathrm{ACF}\_p$ 의 모형이다. $\overline{\mathbb F_5}$ 는 $\mathbb F_5\subseteq\mathbb F_{5^{2}}\subseteq\mathbb F_{5^{6}}\subseteq\mathbb F_{5^{24}}\subseteq\cdots$ 처럼 지수가 $1!,2!,3!,4!,\dots$ 인 유한체들을 합친 체다. 모든 $m$ 이 어떤 $j!$ 를 나누므로 $\mathbb F_{5^m}$ 이 모두 그 안에 든다.

# 성질

## Ax–Grothendieck 정리

$k$ 가 대수적 닫힌 체이고 $f:k^n\to k^n$ 이 다항식 사상일 때, $f$ 가 단사이면 전사다.[^1]

특히 $k=\mathbb C$ 에서 성립한다.

## 1차 문장 번역

고정된 $n$ 과 $d$ 에 대해 "차수 $d$ 이하의 다항식 사상이 단사이면 전사다" 는 체에 대한 1차 문장 $\sigma_{n,d}$ 가 된다. 계수를 한정사로 묶고, 단사성과 전사성을 각각 한정사로 쓴다.

$$
\sigma_{n,d}:\ \forall\thinspace\bar a\thinspace\bigl(\text{단사}(f_{\bar a})\to\text{전사}(f_{\bar a})\bigr)
$$

여기서 $\bar a$ 는 차수 $d$ 이하 단항식들의 계수를 늘어놓은 열이고 $f_{\bar a}$ 는 그 계수로 정한 다항식 사상이다. 단사($f_{\bar a}$) 와 전사($f_{\bar a}$) 는 각각 다음 논리식을 줄여 쓴 것이다.

$$
\forall\bar x\thinspace\forall\bar y\thinspace\bigl(f_{\bar a}(\bar x)=f_{\bar a}(\bar y)\to\bar x=\bar y\bigr),
\qquad
\forall\bar y\thinspace\exists\bar x\thinspace f_{\bar a}(\bar x)=\bar y
$$

성분 하나는 차수 $d$ 이하 단항식 $\binom{n+d}{d}$ 개의 계수를 가지므로 계수는 모두 $n\binom{n+d}{d}$ 개다. $n=2,d=2$ 이면 $12$ 개다. 모든 차수를 한 번에 말하려면 계수 개수를 고정할 수 없어 1차 문장 하나로 쓸 수 없으므로, 정리를 문장들의 모임 $\lbrace\sigma_{n,d}\rbrace$ 로 쪼개는 것이 증명의 첫 단계다.

## 특성 p 에서의 증명

먼저 $k=\overline{\mathbb F_p}$ 에서 보인다. $f$ 가 단사라 하고 $y\in\overline{\mathbb F_p}^n$ 을 잡는다. $\overline{\mathbb F_p}$ 의 원소는 각각 어떤 유한체에 들므로, $y$ 의 좌표와 $f$ 의 계수를 모두 담는 유한체 $\mathbb F_q\subseteq\overline{\mathbb F_p}$ 가 있다. $f$ 는 $\mathbb F_q^n$ 을 자기 자신으로 보내고 거기서도 단사이므로, 유한집합 위의 단사 함수가 전사라는 사실로 $f(x)=y$ 인 $x\in\mathbb F_q^n$ 이 있다. $y$ 가 임의이므로 $f$ 가 전사다.

이렇게 $\sigma_{n,d}$ 는 $\overline{\mathbb F_p}$ 에서 참이다. $\mathrm{ACF}\_p$ 는 완전 이론(complete theory)이므로 $\sigma_{n,d}$ 는 특성 $p$ 인 모든 대수적 닫힌 체에서 참이다. 계수가 $\mathbb F_p(t)$ 의 대수적 폐포의 원소 $t$ 처럼 $\overline{\mathbb F_p}$ 밖에 있으면 담을 유한체가 없으므로 이 단계가 필요하다.

## 특성 0 이전

이전 원리. $\sigma$ 가 체에 대한 1차 문장이고 충분히 큰 모든 소수 $p$ 에 대해 $\mathrm{ACF}\_p\models\sigma$ 이면 $\mathrm{ACF}\_0\models\sigma$ 다.[^2]

$\mathrm{ACF}\_0$ 은 완전 이론이므로, $\mathrm{ACF}\_0\not\models\sigma$ 이면 $\mathrm{ACF}\_0\models\neg\sigma$ 다. 콤팩트성 정리(compactness theorem)에 따라 $\mathrm{ACF}\_0$ 의 어떤 유한 부분집합 $\Delta$ 만으로 $\Delta\models\neg\sigma$ 가 된다. 특성 $0$ 은 소수 $\ell$ 마다 문장 $\ell\cdot 1\ne 0$ 을 하나씩 두어 쓰므로, $\Delta$ 에는 이런 문장이 유한 개만 든다. $\Delta$ 에 나오는 어느 $\ell$ 보다 큰 소수 $p$ 에서는 $\mathrm{ACF}\_p$ 가 $\Delta$ 를 모두 담으므로 $\mathrm{ACF}\_p\models\neg\sigma$ 이고, 가정에 어긋난다.

앞 절에서 각 $\sigma_{n,d}$ 가 모든 소수 $p$ 에 대해 $\mathrm{ACF}\_p$ 에서 참이므로, 이전 원리로 $\mathrm{ACF}\_0\models\sigma_{n,d}$ 다. $\mathbb C$ 는 $\mathrm{ACF}\_0$ 의 모형이므로 $\mathbb C$ 에서 $\sigma_{n,d}$ 가 참이다.

[초곱](ultraproducts.md)으로도 같은 결론에 이른다. 소수 $p$ 마다 특성 $p$ 인 대수적 닫힌 체 $K_p$ 를 하나씩 잡고, 소수 전체의 집합 위의 비주 초필터(non-principal ultrafilter) $U$ 로 초곱을 만들면 특성 $0$ 인 대수적 닫힌 체가 된다. Łoś 정리(Łoś's theorem)로 모든 $K_p$ 에서 참인 $\sigma_{n,d}$ 는 이 초곱에서도 참이고, $\mathrm{ACF}\_0$ 이 완전 이론이므로 $\mathbb C$ 에서도 참이다.

## 역방향의 실패

전사이면서 단사가 아닌 다항식 사상이 있다. $n=1$ 에서 $f(z)=z^2$ 이 $\mathbb C$ 위에서 전사이고 단사가 아니다. 정리의 함의는 한 방향뿐이다.

# 활용

- 대수기하의 증명 이전. 특성 $p$ 에서 확인한 1차 문장을 특성 $0$ 으로 옮기는 논법의 표준 예다. 유한체로 무한체의 정리를 증명하는 방법은 Serre 의 글에 모여 있다.[^3]
- Jacobian 추측(Jacobian conjecture)과의 대비. Jacobian 추측은 특성 $0$ 에서 [Jacobi 행렬](jacobian-matrix.md)의 [행렬식](determinants.md)이 $0$ 아닌 상수인 다항식 사상이 [다항식](polynomial-rings.md) 역사상을 갖는다는 추측이다. 복소수에서 단사인 다항식 사상은 전단사이고 역사상도 다항식이다(W. Rudin, "Injective polynomial maps are automorphisms", American Mathematical Monthly 102 (1995), 540–543). 그래서 이 추측은 행렬식 조건에서 단사성을 끌어내는 문제가 된다.
- 한정사 소거와의 관계. 대수적 닫힌 체의 이론이 한정사 소거(quantifier elimination)를 갖는다는 정리는 [구성가능 집합](constructible-sets.md)의 사영이 구성가능하다는 Chevalley 정리(Chevalley's theorem)와 동치이고, 특성 이전 논법과는 다른 경로다.

[^1]: James Ax, *The elementary theory of finite fields*, Annals of Mathematics 88(2) (1968), 239–271, DOI 10.2307/1970573. Grothendieck 은 EGA(Éléments de géométrie algébrique) IV, Publ. Math. IHÉS 28 (1966), 10.4.11 에서 스킴으로 같은 결과를 얻었다.
[^2]: T. Tao, "Infinite fields, finite fields, and the Ax-Grothendieck theorem" (2009), Remark 4, https://terrytao.wordpress.com/2009/03/07/infinite-fields-finite-fields-and-the-ax-grothendieck-theorem/
[^3]: J.-P. Serre, "How to use finite fields for problems concerning infinite fields", arXiv:0903.0517.

# 연관 문서

## 선수지식

- [모형론](model-theory.md)
- [유한체](finite-fields.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #algebra #field_theory #foundations
