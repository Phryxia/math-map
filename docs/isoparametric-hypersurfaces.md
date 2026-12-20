# 등매개 초곡면

# 개요

**등매개 초곡면(isoparametric hypersurface)** 은 모든 점에서 같은 모양으로 휜 초곡면, 곧 주곡률이 모두 상수인 초곡면이다. 평면을 동심원으로 채우면 각 원은 어디서나 같은 곡률로 휘고 이웃한 원과 일정한 간격을 둔다. 공간을 이렇게 서로 평행하고 어디서나 같은 모양인 초곡면으로 채우는 방법은 그 초곡면들을 등위면으로 갖는 함수로 다루고, 구 안에서는 그런 함수가 다항식의 두 방정식을 만족한다는 것에서 서로 다른 주곡률의 개수가 $1, 2, 3, 4, 6$ 가운데 하나로 정해진다.

# 직관

평면의 함수 $f(x)=\vert x\vert$ 의 등위선은 원점을 중심으로 한 동심원이다. 기울기의 크기는 어디서나 $1$ 이어서 $f=1$ 인 원과 $f=2$ 인 원 사이의 간격은 어디서나 $1$ 이다. 반지름 $s$ 인 원은 모든 점에서 곡률이 $1/s$ 다. 공간에서는 동심 구면, 한 축을 둘러싼 원기둥들, 평행한 평면들이 같은 일을 한다.

3 차원 구 $S^3=\lbrace x\in\mathbb R^4:\vert x\vert=1\rbrace$ 안에서는 다른 예가 있다. $0\lt\theta\lt\pi/2$ 마다 다음 집합을 둔다.

$$
T_\theta=\lbrace x\in S^3: x_1^2+x_2^2=\cos^2\theta,\ x_3^2+x_4^2=\sin^2\theta\rbrace
$$

$T_\theta$ 는 반지름 $\cos\theta$ 인 원과 반지름 $\sin\theta$ 인 원의 곱인 원환면이다. $\theta$ 가 $0$ 과 $\pi/2$ 에 가까워지면 $T_\theta$ 는 대원 $x_3=x_4=0$ 과 대원 $x_1=x_2=0$ 으로 줄어든다. 두 원환면 $T_\theta$, $T_{\theta'}$ 사이의 구면 거리는 어디서나 $\vert\theta-\theta'\vert$ 이므로 이 원환면들은 서로 평행하다.

$\mathbb R^3$ 의 도넛 모양 [원환면](torus.md)은 바깥쪽은 공처럼, 안쪽은 말안장처럼 휘어 주곡률이 점마다 다르다. $T_\theta$ 는 그렇지 않다. 두 원 방향의 주곡률이 어느 점에서나 $\tan\theta$ 와 $-\cot\theta$ 로 같다. $\theta=\pi/6$ 이면 $1/\sqrt3$ 과 $-\sqrt3$ 이고, $\theta=\pi/4$ 이면 $1$ 과 $-1$ 이다.

# 정의

## 등매개 초곡면

$\mathbb R^n$ 이나 구 $S^n$ 안의 초곡면에서 모든 주곡률이 상수이면 **등매개 초곡면(isoparametric hypersurface)** 이라 한다. 주곡률은 [곡률](curvature.md) 문서의 모양 연산자의 고윳값이다. 서로 다른 주곡률의 개수를 $g$, 각 주곡률의 고유공간 차원을 그 주곡률의 **중복도(multiplicity)** $m_i$ 라 쓴다.

직관 절의 $T_\theta$ 는 $S^3$ 의 등매개 초곡면이고 $g=2$, $m_1=m_2=1$ 이다. $S^n$ 안의 반지름이 $1$ 보다 작은 구면은 $g=1$ 인 등매개 초곡면이다.

## 등매개 함수

함수 $f$ 의 기울기의 크기와 Laplace 작용소 값이 $f$ 의 값만으로 정해지면, 곧 함수 $a$, $b$ 가 있어 다음 두 식을 만족하면 $f$ 를 **등매개 함수(isoparametric function)** 라 한다.

$$
\begin{gathered}
\vert\nabla f\vert^2=a(f)\cr
\Delta f=b(f)
\end{gathered}
$$

첫째 식은 등위면들이 서로 평행하다는 것이고, 둘째 식은 각 등위면 위에서 평균곡률이 일정하다는 것이다.

$S^3$ 위에서 $F(x)=x_1^2+x_2^2-x_3^2-x_4^2$ 를 제한한 $f$ 는 등매개 함수다. $\mathbb R^4$ 의 기울기는 $2(x_1,x_2,-x_3,-x_4)$ 이고 그 크기의 제곱은 $4$ 다. 구에 접하는 성분만 남기면 $\vert\nabla f\vert^2=4-4f^2$ 이다.

$F$ 는 $\Delta F=0$ 인 2 차 동차다항식이므로 구 위의 Laplace 작용소 값은 $\Delta f=-8f$ 다. $f=\cos 2\theta$ 인 등위면이 $T_\theta$ 다.

## 초점 부분다양체

등매개 함수의 기울기가 $0$ 인 점의 집합을 **초점 부분다양체(focal submanifold)** 라 한다. 직관 절의 예에서는 $f=1$ 인 대원 $x_3=x_4=0$ 과 $f=-1$ 인 대원 $x_1=x_2=0$ 이다. 등매개 초곡면들은 초점 부분다양체를 둘러싼 관이다.

# 성질

## 함수와 초곡면의 대응

$\mathbb R^n$, $S^n$, 쌍곡공간에서 초곡면이 국소적으로 등매개 초곡면일 필요충분조건은 그 초곡면이 어떤 등매개 함수의 정칙 등위면이라는 것이다[^1][^3]. 이때 다른 정칙 등위면들은 그 초곡면의 평행 초곡면이고 모두 등매개 초곡면이다.

## Cartan 항등식

곡률이 $c$ 인 공간의 등매개 초곡면에서 서로 다른 주곡률 $\lambda_1,\dots,\lambda_g$ 와 중복도 $m_j$ 는 각 $i$ 마다 다음 등식을 만족한다[^3]. 합은 $j\ne i$ 인 모든 $j$ 에 걸친다.

$$
\sum m_j\frac{c+\lambda_i\lambda_j}{\lambda_i-\lambda_j}=0
$$

$T_\theta$ 에서는 $c=1$, $\lambda_1=\tan\theta$, $\lambda_2=-\cot\theta$ 이므로 $1+\lambda_1\lambda_2=1-1=0$ 이다.

## Euclid 공간의 분류

$\mathbb R^n$ 의 등매개 초곡면은 초평면, 구면, $S^k\times\mathbb R^{n-1-k}$ 꼴의 원기둥의 열린 부분집합이다[^1]. 그래서 $g\le 2$ 이다.

증명은 $c=0$ 인 Cartan 항등식에서 $\lambda_i$ 를 가장 작은 양의 주곡률로 잡는 데서 시작한다. $\lambda_j\gt\lambda_i$ 인 항과 $\lambda_j\lt 0$ 인 항은 모두 음수이고 $\lambda_j=0$ 인 항은 $0$ 이다. 합이 $0$ 이려면 $\lambda_i$ 밖의 주곡률은 모두 $0$ 이다. 양의 주곡률이 없으면 $-\lambda$ 로 같은 논의를 한다.

## Münzner 정리

$S^n$ 의 등매개 초곡면에서 $g$ 는 $1, 2, 3, 4, 6$ 가운데 하나다[^2]. 주곡률은 어떤 $0\lt\varphi\lt\pi/g$ 에 대해 $k=1,\dots,g$ 마다 다음 꼴이고, 중복도는 $m_k=m_{k+2}$ 를 만족한다. 첨자는 $g$ 로 나눈 나머지로 읽는다.

$$
\lambda_k=\cot\left(\varphi+\frac{(k-1)\pi}{g}\right)
$$

그래서 $g$ 가 홀수이면 중복도가 모두 같다. $T_\theta$ 는 $g=2$, $\varphi=\pi/2-\theta$ 인 경우다.

또 이 초곡면은 $\mathbb R^{n+1}$ 의 $g$ 차 동차다항식 $F$ 의 등위면을 구에 제한한 것이고, $F$ 는 다음 **Cartan–Münzner 방정식(Cartan–Münzner equations)** 을 만족한다[^2].

$$
\begin{gathered}
\vert\nabla F\vert^2=g^2\vert x\vert^{2g-2}\cr
\Delta F=\frac{g^2}{2}(m_2-m_1)\vert x\vert^{g-2}
\end{gathered}
$$

직관 절의 $F$ 는 $g=2$ 에서 $\vert\nabla F\vert^2=4\vert x\vert^2$, $\Delta F=0$ 이고 $m_1=m_2=1$ 과 맞는다.

## g=3 의 분류

$g=3$ 인 $S^n$ 의 등매개 초곡면은 중복도 $m$ 이 $1, 2, 4, 8$ 가운데 하나이고 $n=3m+1$ 이다[^1]. 각각은 실수, 복소수, 사원수, 팔원수 위의 사영평면을 $S^4$, $S^7$, $S^{13}$, $S^{25}$ 에 넣은 [Veronese 매장](veronese-embedding.md)을 둘러싼 관이다.

## 고유 Dupin 성질

등매개 초곡면은 주곡률이 상수이므로 각 주곡률이 자기 곡률선 방향으로 일정하고, $g$ 도 곡면 전체에서 일정하다. 그래서 [Lie 구 기하](lie-sphere-geometry.md) 문서의 고유 Dupin 초곡면이다. Thorbergsson 은 Münzner 정리의 $g$ 제한이 $S^n$ 의 콤팩트 연결 고유 Dupin 초곡면에도 성립한다는 것을 증명했다[^4].

# 활용

- [극소곡면](minimal-surfaces.md). 등매개 초곡면의 평행족마다 평균곡률이 $0$ 인 것이 하나 있어 구 안의 콤팩트 극소 초곡면의 예가 된다. $T_\theta$ 의 평행족에서는 주곡률이 $1$, $-1$ 인 $\theta=\pi/4$ 의 원환면이다.
- Lie 구 기하. 고유 Dupin 초곡면의 분류에서 등매개 초곡면이 기준이 된다. $g=3$ 인 $S^n$ 의 콤팩트 연결 고유 Dupin 초곡면은 등매개 초곡면과 Lie 동치다[^5].
- 등위면이 평행한 함수. 첫째 식과 둘째 식을 함께 만족하는 함수는 열이나 파동의 등위면이 서로 평행하게 퍼지는 해를 준다. 등매개라는 이름이 이 문제에서 왔다[^1].

[^1]: T. E. Cecil, P. J. Ryan, *Geometry of Hypersurfaces*, Springer, 2015.

[^2]: H. F. Münzner, "Isoparametrische Hyperflächen in Sphären", *Mathematische Annalen* 251 (1980), 57–71.

[^3]: É. Cartan, "Familles de surfaces isoparamétriques dans les espaces à courbure constante", *Annali di Matematica Pura ed Applicata* 17 (1938), 177–191.

[^4]: G. Thorbergsson, "Dupin hypersurfaces", *Bulletin of the London Mathematical Society* 15 (1983), 493–498.

[^5]: T. E. Cecil, *Lie Sphere Geometry: With Applications to Submanifolds*, 2nd ed., Springer, 2008.

# 연관 문서

## 선수지식

- [Lie 구 기하](lie-sphere-geometry.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #algebra #analysis
